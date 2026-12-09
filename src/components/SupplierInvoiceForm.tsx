"use client";

import { useEffect, useMemo, useState } from "react";
import { collection, documentId, getDocs, query, where } from "firebase/firestore";
import { Eye, Plus, Trash2, CheckSquare } from "lucide-react";
import { db } from "@/lib/firebase";
import { formatSupplierMoney } from "@/lib/firestore/supplierOrders";
import { createSupplierInvoice } from "@/lib/firestore/supplierInvoices";
import {
  SupplierOrder,
  SupplierOrderKind,
  SupplierInvoice,
  SupplierInvoiceLineItem,
  SupplierCurrency,
  SUPPLIER_ORDER_INSTALLMENT_LABEL,
  SUPPLIER_ORDER_KIND_LABEL,
  SUPPLIER_ORDER_KIND_BADGE_CLASS,
} from "@/lib/types";
import { zh, useZhAutoTranslate, translateToKoreanForCache } from "@/lib/i18n";
import NumberInput from "@/components/NumberInput";
import PrintablePreview from "@/components/PrintablePreview";
import SupplierInvoiceDocument from "@/components/SupplierInvoiceDocument";
import { takeAiAssistantDraft } from "@/lib/aiAssistantHandoff";

function newId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

// "청구서 작성" 폼 — 협력사 본인(my-invoices)과 관리자가 협력사 대신 만들 때(SupplierInvoicesTab)
// 둘 다에서 쓴다. 발주서를 골라 묶거나 발주서와 무관한 항목을 직접 입력해 청구서를 만드는
// 로직(선금/잔금 비율, 미납금 자동 반영, 번역)이 꽤 많아서, 두 화면에서 각자 베껴두면
// 조금만 바뀌어도 어긋나기 쉽다 — 한 곳에 두고 "누구 명의로 만드는지"만 바깥에서 받는다.
export default function SupplierInvoiceForm({
  partnerId,
  partnerName,
  partnerBrandName,
  partnerProjectIds,
  createdByUid,
  isZh,
  orders,
  invoices,
  invoicesLoaded,
  enableAiDraftHandoff = false,
  onClose,
  onCreated,
}: {
  partnerId: string;
  partnerName: string;
  partnerBrandName?: string;
  partnerProjectIds: string[];
  // 실제로 이 작업을 한 사람(협력사 본인 또는 대신 만든 관리자) — partnerId와 다를 수 있다.
  createdByUid: string;
  isZh: boolean;
  // 발주서·청구서 목록은 바깥에서 받는다 — 호출하는 화면(my-invoices는 "미수금 현황" 요약에도,
  // SupplierInvoicesTab은 협력사 선택 목록에도) 쪽에서 이미 같은 데이터가 필요한 경우가 많아,
  // 리스너를 중복으로 맺지 않고 여기서는 받은 값만 쓴다.
  orders: SupplierOrder[];
  invoices: SupplierInvoice[];
  invoicesLoaded: boolean;
  // /organize AI 비서가 준비해둔 초안을 이어받는 기능 — 협력사 본인 세션에서만 의미가 있다.
  enableAiDraftHandoff?: boolean;
  onClose?: () => void;
  onCreated?: () => void;
}) {
  const [projects, setProjects] = useState<{ id: string; name: string; nameZh?: string }[]>([]);

  const [currencyChoice, setCurrencyChoice] = useState<SupplierCurrency>("USD");
  const currency: SupplierCurrency = isZh ? "CNY" : currencyChoice;
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [orderBillingOverrides, setOrderBillingOverrides] = useState<Record<string, { type: "deposit" | "balance" | "full"; percent: number }>>({});
  const [customItems, setCustomItems] = useState<{ id: string; description: string; amount: number; projectId: string }[]>([]);
  const [title, setTitle] = useState(() => {
    const now = new Date();
    return isZh ? `${now.getMonth() + 1}月账单` : `${now.getMonth() + 1}월 청구서`;
  });
  const [memo, setMemo] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [previewData, setPreviewData] = useState<{ items: SupplierInvoiceLineItem[]; titleKo?: string; memoKo?: string } | null>(null);
  const [previewLang, setPreviewLang] = useState<"zh" | "ko">(isZh ? "zh" : "ko");
  const [includeAdjustment, setIncludeAdjustment] = useState(true);

  // /organize의 AI 비서가 "청구서 작성"으로 판단한 결과를 여기로 넘겨받는다 — 협력사 본인
  // 세션에서만 켠다(관리자가 대신 만들 때는 관련 없다).
  const [pendingOrderNumbers, setPendingOrderNumbers] = useState<string[] | null>(null);
  useEffect(() => {
    if (!enableAiDraftHandoff) return;
    const draft = takeAiAssistantDraft("invoice");
    if (!draft) return;
    setSelectedOrderIds([]);
    setOrderBillingOverrides({});
    if (draft.currency) setCurrencyChoice(draft.currency);
    const now = new Date();
    setTitle(isZh ? `${now.getMonth() + 1}月账单` : `${now.getMonth() + 1}월 청구서`);
    setCustomItems(
      draft.items.map((it) => {
        const qtyLabel = it.quantity > 1 ? ` ${it.quantity}${it.unit || "EA"} × ${it.unitPrice.toLocaleString()}` : "";
        const amount = it.quantity > 0 ? it.quantity * it.unitPrice : it.unitPrice;
        return { id: newId(), description: `${it.name}${it.spec ? ` (${it.spec})` : ""}${qtyLabel}`, amount, projectId: "" };
      })
    );
    setMemo(draft.memo ?? "");
    setSubmitError("");
    if (draft.orderNumbers && draft.orderNumbers.length > 0) setPendingOrderNumbers(draft.orderNumbers);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enableAiDraftHandoff, isZh]);

  useEffect(() => {
    if (!pendingOrderNumbers || orders.length === 0) return;
    const matchedIds = orders.filter((o) => pendingOrderNumbers.includes(o.soNumber)).map((o) => o.id);
    if (matchedIds.length > 0) setSelectedOrderIds((prev) => Array.from(new Set([...prev, ...matchedIds])));
    setPendingOrderNumbers(null);
  }, [orders, pendingOrderNumbers]);

  useEffect(() => {
    if (partnerProjectIds.length === 0) { setProjects([]); return; }
    (async () => {
      const list: { id: string; name: string; nameZh?: string }[] = [];
      for (const part of chunk(partnerProjectIds, 10)) {
        const snap = await getDocs(query(collection(db, "projects"), where(documentId(), "in", part)));
        snap.docs.forEach((d) => list.push({ id: d.id, name: d.data().name, nameZh: d.data().nameZh || undefined }));
      }
      setProjects(list);
    })();
  }, [partnerProjectIds]);

  const zhProjectNames = useZhAutoTranslate(isZh, [
    ...projects.map((p) => p.name),
    ...orders.map((o) => o.linkedProjectName || "").filter(Boolean),
  ]);
  function trProjectName(name: string, nameZh?: string): string {
    return (isZh && nameZh) || zhProjectNames[name] || name;
  }

  const invoicedAmountByOrderId = useMemo(() => {
    const map = new Map<string, number>();
    for (const inv of invoices) {
      for (const it of inv.items) {
        if (it.source !== "order" || !it.supplierOrderId) continue;
        map.set(it.supplierOrderId, (map.get(it.supplierOrderId) ?? 0) + it.amount);
      }
    }
    return map;
  }, [invoices]);

  function remainingOf(o: SupplierOrder): number {
    const invoiced = invoicedAmountByOrderId.get(o.id) ?? 0;
    return Math.max(0, Math.round((o.totalAmount - invoiced) * 100) / 100);
  }

  const unreconciled = useMemo(() => {
    const matches = invoices.filter(
      (inv) => inv.status === "paid" && typeof inv.paidAmount === "number" && !inv.carriedForward && inv.currency === currency
    );
    const amount = matches.reduce((sum, inv) => sum + (inv.totalAmount - (inv.paidAmount ?? inv.totalAmount)), 0);
    return { invoiceIds: matches.map((inv) => inv.id), amount: Math.round(amount * 100) / 100 };
  }, [invoices, currency]);

  function needsPhaseSelector(o: SupplierOrder): boolean {
    return !!o.installmentType || (invoicedAmountByOrderId.get(o.id) ?? 0) > 0.009;
  }

  function defaultBilling(o: SupplierOrder): { type: "deposit" | "balance" | "full"; percent: number } {
    const invoiced = invoicedAmountByOrderId.get(o.id) ?? 0;
    if (invoiced <= 0.009) {
      return o.installmentType
        ? { type: o.installmentType, percent: o.installmentType === "full" ? 100 : (o.installmentPercent ?? 50) }
        : { type: "full", percent: 100 };
    }
    const remainPercent = Math.round(((o.totalAmount - invoiced) / o.totalAmount) * 100);
    return { type: "balance", percent: Math.min(100, Math.max(1, remainPercent)) };
  }

  function getBilling(o: SupplierOrder): { type: "deposit" | "balance" | "full"; percent: number } {
    return orderBillingOverrides[o.id] ?? defaultBilling(o);
  }

  function billedAmountForOrder(o: SupplierOrder): number {
    const billing = getBilling(o);
    const pct = billing.type === "full" ? 100 : billing.percent;
    const raw = Math.round(o.totalAmount * (pct / 100) * 100) / 100;
    return Math.min(remainingOf(o), raw);
  }

  const outstandingOrders = orders.filter((o) => o.status === "issued" && remainingOf(o) > 0.009);
  const outstandingByCurrency = useMemo(() => {
    const map = new Map<SupplierCurrency, SupplierOrder[]>();
    outstandingOrders.forEach((o) => map.set(o.currency, [...(map.get(o.currency) ?? []), o]));
    return map;
  }, [outstandingOrders]);

  function toggleOrder(id: string) {
    setSelectedOrderIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function addCustomItem() {
    setCustomItems((prev) => [...prev, { id: newId(), description: "", amount: 0, projectId: "" }]);
  }

  const selectedOrders = orders.filter((o) => selectedOrderIds.includes(o.id));
  const adjustmentApplied = includeAdjustment && unreconciled.invoiceIds.length > 0 && unreconciled.amount !== 0;
  const total =
    selectedOrders.reduce((sum, o) => sum + billedAmountForOrder(o), 0) +
    customItems.reduce((sum, c) => sum + (c.amount || 0), 0) +
    (adjustmentApplied ? unreconciled.amount : 0);
  const hasItems = selectedOrders.length > 0 || customItems.some((c) => c.description.trim() && c.amount > 0) || adjustmentApplied;

  function buildItems(): SupplierInvoiceLineItem[] {
    return [
      ...(adjustmentApplied
        ? [
            {
              id: newId(),
              source: "adjustment" as const,
              description: zh(isZh, unreconciled.amount > 0 ? "이전 청구서 미납금 반영" : "이전 청구서 초과입금 반영"),
              descriptionKo: unreconciled.amount > 0 ? "이전 청구서 미납금 반영" : "이전 청구서 초과입금 반영",
              amount: unreconciled.amount,
            },
          ]
        : []),
      ...selectedOrders.map((o) => {
        const billing = getBilling(o);
        const showBracket = needsPhaseSelector(o);
        return {
          id: newId(),
          source: "order" as const,
          supplierOrderId: o.id,
          soNumber: o.soNumber,
          linkedProjectId: o.linkedProjectId,
          linkedProjectName: o.linkedProjectName,
          description: `${showBracket ? `[${SUPPLIER_ORDER_INSTALLMENT_LABEL[billing.type]}] ` : ""}${o.items.map((it) => it.name).join(", ") || o.soNumber}`,
          amount: billedAmountForOrder(o),
        };
      }),
      ...customItems
        .filter((c) => c.description.trim() && c.amount > 0)
        .map((c) => ({
          id: c.id,
          source: "custom" as const,
          linkedProjectId: c.projectId || undefined,
          linkedProjectName: projects.find((p) => p.id === c.projectId)?.name,
          description: c.description.trim(),
          amount: c.amount,
        })),
    ];
  }

  async function buildItemsWithTranslation(): Promise<{ items: SupplierInvoiceLineItem[]; titleKo?: string; memoKo?: string }> {
    const items = buildItems();
    if (!isZh) return { items };
    const customIndexes = items.map((it, i) => (it.source === "custom" ? i : -1)).filter((i) => i >= 0);
    const texts = [...customIndexes.map((i) => items[i].description), title.trim(), memo.trim()];
    const translations = await translateToKoreanForCache(texts);
    const translatedItems = items.map((it, i) => {
      const idx = customIndexes.indexOf(i);
      if (idx === -1) return it;
      const ko = translations[idx];
      return ko ? { ...it, descriptionKo: ko } : it;
    });
    const titleKo = translations[translations.length - 2] ?? undefined;
    const memoKo = translations[translations.length - 1] ?? undefined;
    return { items: translatedItems, titleKo: titleKo ?? undefined, memoKo: memoKo ?? undefined };
  }

  async function handleSubmit() {
    if (buildItems().length === 0) {
      setSubmitError(zh(isZh, "청구할 항목이 없습니다."));
      return;
    }
    setSubmitting(true);
    setSubmitError("");
    try {
      const { items, titleKo, memoKo } = await buildItemsWithTranslation();
      await createSupplierInvoice({
        partnerId,
        partnerName,
        currency,
        items,
        title: title.trim() || undefined,
        titleKo,
        memo: memo.trim() || undefined,
        memoKo,
        createdBy: createdByUid,
        adjustmentSourceInvoiceIds: adjustmentApplied ? unreconciled.invoiceIds : undefined,
      });
      onCreated?.();
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : zh(isZh, "청구서 제출에 실패했습니다."));
    } finally {
      setSubmitting(false);
    }
  }

  if (showPreview && previewData) {
    return (
      <PrintablePreview
        onClose={() => setShowPreview(false)}
        label={zh(isZh, "제출 전 미리보기 — 실제 청구서와 동일합니다.")}
        right={
          <div className="flex items-center gap-3">
            {isZh && (
              <div className="flex overflow-hidden rounded-full border border-[#d1d1d6]">
                <button
                  onClick={() => setPreviewLang("zh")}
                  className={`px-4 py-1.5 text-xs font-medium ${previewLang === "zh" ? "bg-[#1d1d1f] text-white" : "text-[#1d1d1f]"}`}
                >
                  中文版
                </button>
                <button
                  onClick={() => setPreviewLang("ko")}
                  className={`px-4 py-1.5 text-xs font-medium ${previewLang === "ko" ? "bg-[#1d1d1f] text-white" : "text-[#1d1d1f]"}`}
                >
                  한국어판
                </button>
              </div>
            )}
            <p className="text-xs text-[#86868b]">{zh(isZh, "제출한 뒤 \"미리보기 / PDF\"에서 인쇄할 수 있습니다.")}</p>
          </div>
        }
      >
        <SupplierInvoiceDocument
          lang={previewLang}
          brandName={partnerBrandName}
          data={{
            invoiceNumber: zh(isZh, "미리보기 (제출 전)"),
            partnerName,
            currency,
            items: previewData.items,
            totalAmount: total,
            title: title.trim() || undefined,
            titleKo: previewData.titleKo,
            memo: memo.trim() || undefined,
            memoKo: previewData.memoKo,
            submittedAt: Date.now(),
          }}
        />
      </PrintablePreview>
    );
  }

  return (
    <div className="space-y-4 rounded-3xl bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-[#1d1d1f]">{zh(isZh, "청구서 작성")}</p>
        {isZh ? (
          <span className="rounded-xl border border-[#d1d1d6] bg-[#f5f5f7] px-3 py-1.5 text-xs font-medium text-[#1d1d1f]">CNY ¥</span>
        ) : (
          <select
            value={currencyChoice}
            onChange={(e) => { setCurrencyChoice(e.target.value as SupplierCurrency); setSelectedOrderIds([]); }}
            className="rounded-xl border border-[#d1d1d6] bg-white px-3 py-1.5 text-xs text-[#1d1d1f] outline-none focus:border-[#86868b]"
          >
            <option value="USD">USD $</option>
            <option value="CNY">CNY ¥</option>
            <option value="KRW">KRW ₩</option>
          </select>
        )}
      </div>

      <div>
        <p className="mb-1.5 text-xs font-medium text-[#86868b]">{zh(isZh, "청구서 제목")}</p>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={zh(isZh, "예: 10월 청구서")}
          className="w-full rounded-xl border border-[#d1d1d6] px-3 py-2 text-sm text-[#1d1d1f] outline-none focus:border-[#86868b]"
        />
      </div>

      {!invoicesLoaded ? (
        <p className="text-xs text-[#86868b]">{zh(isZh, "불러오는 중...")}</p>
      ) : unreconciled.invoiceIds.length > 0 && unreconciled.amount !== 0 ? (
        <div className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-xs ${unreconciled.amount > 0 ? "bg-amber-50" : "bg-blue-50"}`}>
          <div>
            <p className={`font-semibold ${unreconciled.amount > 0 ? "text-amber-700" : "text-blue-700"}`}>
              {zh(isZh, "미납금 현황")}: {formatSupplierMoney(unreconciled.amount, currency)}
            </p>
            <p className="mt-0.5 text-[#86868b]">{zh(isZh, "지난 청구서 중 실제 입금액이 청구액보다 적었던 차액입니다.")}</p>
          </div>
          <button
            onClick={() => setIncludeAdjustment((v) => !v)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition ${
              includeAdjustment ? "bg-[#1d1d1f] text-white" : "border border-[#d1d1d6] text-[#1d1d1f] hover:border-[#86868b]"
            }`}
          >
            {includeAdjustment ? zh(isZh, "포함 취소") : zh(isZh, "이번 청구서에 포함")}
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 rounded-2xl bg-[#f5f5f7] px-4 py-3 text-xs text-[#86868b]">
          <CheckSquare size={14} className="shrink-0 text-[#1d1d1f]" />
          {zh(isZh, "미납금 없음")}
        </div>
      )}

      <div>
        <p className="mb-1.5 text-xs font-medium text-[#86868b]">{zh(isZh, "미청구 발주서 중 이번에 청구할 건 선택")}</p>
        <div className="space-y-1.5">
          {(outstandingByCurrency.get(currency) ?? []).map((o) => {
            const billing = getBilling(o);
            const remaining = remainingOf(o);
            const checked = selectedOrderIds.includes(o.id);
            const showSelector = needsPhaseSelector(o);
            const orderKinds = Array.from(new Set(o.items.map((it) => it.orderKind ?? "production")));
            const singleKind = orderKinds.length === 1 ? orderKinds[0] : null;
            return (
              <div key={o.id} className="rounded-xl border border-[#d1d1d6] px-3 py-2 text-xs">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={checked} onChange={() => toggleOrder(o.id)} />
                  <span className="min-w-0 flex-1 truncate text-[#1d1d1f]">
                    {o.soNumber}{o.linkedProjectName ? ` · ${trProjectName(o.linkedProjectName)}` : ""}
                    {singleKind && (
                      <span className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${SUPPLIER_ORDER_KIND_BADGE_CLASS[singleKind]}`}>
                        {zh(isZh, SUPPLIER_ORDER_KIND_LABEL[singleKind])}
                      </span>
                    )}
                    {o.installmentType && (
                      <span className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${o.installmentType === "full" ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"}`}>
                        {zh(isZh, SUPPLIER_ORDER_INSTALLMENT_LABEL[o.installmentType])}
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 text-right font-medium text-[#1d1d1f]">
                    {formatSupplierMoney(billedAmountForOrder(o), o.currency)}
                  </span>
                </label>
                {remaining < o.totalAmount && (
                  <p className="mt-1 pl-6 text-[10px] text-[#86868b]">
                    {zh(isZh, "전체")} {formatSupplierMoney(o.totalAmount, o.currency)} · {zh(isZh, "남은 금액")} {formatSupplierMoney(remaining, o.currency)}
                  </p>
                )}
                {checked && showSelector && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 pl-6">
                    <select
                      value={billing.type}
                      onChange={(e) => {
                        const type = e.target.value as "deposit" | "balance" | "full";
                        setOrderBillingOverrides((prev) => ({
                          ...prev,
                          [o.id]: { type, percent: type === "full" ? 100 : (prev[o.id]?.percent ?? billing.percent) },
                        }));
                      }}
                      className="rounded-lg border border-[#d1d1d6] bg-white px-2 py-1 text-[11px] outline-none focus:border-[#86868b]"
                    >
                      <option value="deposit">{zh(isZh, "선금")}</option>
                      <option value="balance">{zh(isZh, "잔금")}</option>
                      <option value="full">{zh(isZh, "완납")}</option>
                    </select>
                    {billing.type !== "full" && (
                      <span className="flex items-center gap-1">
                        <input
                          type="number"
                          min={1}
                          max={100}
                          value={billing.percent}
                          onChange={(e) => {
                            const percent = Math.min(100, Math.max(1, Number(e.target.value) || 1));
                            setOrderBillingOverrides((prev) => ({ ...prev, [o.id]: { type: billing.type, percent } }));
                          }}
                          className="w-12 rounded-lg border border-[#d1d1d6] bg-white px-1.5 py-1 text-[11px] outline-none focus:border-[#86868b]"
                        />
                        <span className="text-[11px] text-[#86868b]">% {zh(isZh, "청구")}</span>
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          {(outstandingByCurrency.get(currency) ?? []).length === 0 && (
            <p className="text-xs text-[#86868b]">{zh(isZh, "이 통화로 청구할 발주서가 없습니다.")}</p>
          )}
        </div>
      </div>

      <div>
        <p className="mb-1.5 text-xs font-medium text-[#86868b]">{zh(isZh, "발주서와 무관한 항목 직접 추가")}</p>
        <div className="space-y-1.5">
          {customItems.map((c) => (
            <div key={c.id} className="flex flex-wrap items-center gap-1.5">
              <input
                value={c.description}
                onChange={(e) => setCustomItems((prev) => prev.map((it) => (it.id === c.id ? { ...it, description: e.target.value } : it)))}
                placeholder={zh(isZh, "내용")}
                className="min-w-[8rem] flex-1 rounded-lg border border-[#d1d1d6] px-2 py-1.5 text-xs outline-none focus:border-[#86868b]"
              />
              <select
                value={c.projectId}
                onChange={(e) => setCustomItems((prev) => prev.map((it) => (it.id === c.id ? { ...it, projectId: e.target.value } : it)))}
                className="rounded-lg border border-[#d1d1d6] bg-white px-2 py-1.5 text-xs outline-none focus:border-[#86868b]"
              >
                <option value="">{zh(isZh, "프로젝트 없음")}</option>
                {projects.map((p) => <option key={p.id} value={p.id}>{trProjectName(p.name, p.nameZh)}</option>)}
              </select>
              <NumberInput
                value={c.amount}
                onChange={(n) => setCustomItems((prev) => prev.map((it) => (it.id === c.id ? { ...it, amount: n } : it)))}
                placeholder={zh(isZh, "금액")}
                className="w-24 rounded-lg border border-[#d1d1d6] bg-white px-2 py-1.5 text-xs outline-none focus:border-[#86868b]"
              />
              <button onClick={() => setCustomItems((prev) => prev.filter((it) => it.id !== c.id))} className="rounded-full p-1 text-[#d1d1d6] hover:bg-red-50 hover:text-red-500">
                <Trash2 size={12} />
              </button>
            </div>
          ))}
          <button onClick={addCustomItem} className="flex items-center gap-1 text-xs font-medium text-[#86868b] hover:text-[#1d1d1f]">
            <Plus size={12} /> {zh(isZh, "항목 추가")}
          </button>
        </div>
      </div>

      <textarea
        value={memo}
        onChange={(e) => setMemo(e.target.value)}
        rows={2}
        placeholder={zh(isZh, "비고 (선택)")}
        className="w-full resize-none rounded-xl border border-[#d1d1d6] px-3 py-2 text-sm text-[#1d1d1f] outline-none focus:border-[#86868b]"
      />

      <div className="flex items-center justify-between border-t border-[#f0f0f0] pt-3">
        <span className="text-sm text-[#86868b]">{zh(isZh, "합계")}</span>
        <span className="text-lg font-bold text-[#1d1d1f]">{formatSupplierMoney(total, currency)}</span>
      </div>
      {submitError && <p className="text-xs text-red-500">{submitError}</p>}
      <div className="flex gap-2">
        <button
          onClick={handleSubmit}
          disabled={submitting || !hasItems}
          className="rounded-full bg-[#1d1d1f] px-5 py-2 text-sm font-medium text-white transition hover:bg-black disabled:opacity-50"
        >
          {submitting ? zh(isZh, "제출 중...") : zh(isZh, "청구서 제출")}
        </button>
        <button
          onClick={async () => {
            setPreviewLoading(true);
            setPreviewLang(isZh ? "zh" : "ko");
            try {
              setPreviewData(await buildItemsWithTranslation());
              setShowPreview(true);
            } finally {
              setPreviewLoading(false);
            }
          }}
          disabled={!hasItems || previewLoading}
          className="flex items-center gap-1.5 rounded-full border border-[#d1d1d6] px-5 py-2 text-sm font-medium text-[#1d1d1f] transition hover:border-[#86868b] disabled:opacity-50"
        >
          <Eye size={14} /> {previewLoading ? zh(isZh, "불러오는 중...") : zh(isZh, "미리보기")}
        </button>
        {onClose && (
          <button onClick={onClose} className="rounded-full border border-[#d1d1d6] px-5 py-2 text-sm text-[#1d1d1f] hover:bg-[#f5f5f7]">
            {zh(isZh, "취소")}
          </button>
        )}
      </div>
    </div>
  );
}
