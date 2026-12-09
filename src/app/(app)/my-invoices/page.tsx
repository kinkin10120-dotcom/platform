"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { FileText, Plus, Receipt, Trash2 } from "lucide-react";
import { listenSupplierOrdersByPartner, formatSupplierMoney } from "@/lib/firestore/supplierOrders";
import { useAuth } from "@/lib/auth-context";
import {
  listenSupplierInvoicesByPartner,
  deleteSupplierInvoice,
  reportSupplierInvoicePaidAmount,
} from "@/lib/firestore/supplierInvoices";
import {
  SupplierOrder,
  SupplierOrderKind,
  SupplierInvoice,
  SupplierCurrency,
  SUPPLIER_INVOICE_STATUS_LABEL,
  SUPPLIER_ORDER_KIND_LABEL,
  SUPPLIER_ORDER_KIND_BADGE_CLASS,
} from "@/lib/types";
import { zh, usePartnerZh, useZhAutoTranslate } from "@/lib/i18n";
import NumberInput from "@/components/NumberInput";
import SupplierInvoiceForm from "@/components/SupplierInvoiceForm";
import { toProxiedUrl } from "@/lib/storageProxy";
import { getCached, setCached } from "@/lib/queryCache";

const STATUS_STYLE: Record<string, string> = {
  submitted: "bg-amber-50 text-amber-600",
  paid: "bg-green-50 text-green-600",
};

// 협력사(파트너) 계정 전용 — HANDYHAND가 발행한 발주서 중 아직 청구서에 담지 않은 것(미수금)을
// 보여주고, 그걸 골라(또는 발주서와 무관한 비용을 직접 입력해) 청구서를 제출한다. 실제 작성
// 폼(발주 선택·선금/잔금·미납금 반영)은 관리자가 대신 만들 때(SupplierInvoicesTab)와 공유하는
// SupplierInvoiceForm이 맡는다 — 여기서는 "협력사 본인"이라는 맥락만 채워 넘긴다.
export default function MyInvoicesPage() {
  const { appUser } = useAuth();
  const isPartner = appUser?.role === "partner";
  const isZh = usePartnerZh();
  // 메뉴 전환 때마다 리스너를 새로 맺고 첫 응답을 기다리느라 "불러오는 중..."이 매번
  // 길게 보였다 — 직전에 받아온 값을 캐시에서 먼저 꺼내 보여주고, 리스너는 그대로
  // 백그라운드에서 다시 맺어 최신값으로 조용히 갱신한다.
  const ordersCacheKey = `my-invoices:orders:${appUser?.uid}`;
  const invoicesCacheKey = `my-invoices:invoices:${appUser?.uid}`;
  const [orders, setOrders] = useState<SupplierOrder[]>(() => getCached(ordersCacheKey) ?? []);
  const [invoices, setInvoices] = useState<SupplierInvoice[]>(() => getCached(invoicesCacheKey) ?? []);
  const [loaded, setLoaded] = useState(() => getCached(invoicesCacheKey) !== undefined);

  // 실제 입금액은 관리자가 추측해서 적는 게 아니라, 송금을 받은 협력사 본인만 정확히
  // 아는 값이라 여기서 직접 입력한다 — 청구서별로 입력 중인 값과 저장 중 여부를 따로 든다.
  const [paidAmountDrafts, setPaidAmountDrafts] = useState<Record<string, number>>({});
  const [savingPaidAmountId, setSavingPaidAmountId] = useState<string | null>(null);

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (!appUser || !isPartner) return;
    return listenSupplierOrdersByPartner(appUser.uid, (o) => {
      setOrders(o);
      setCached(ordersCacheKey, o);
    });
  }, [appUser, isPartner, ordersCacheKey]);

  useEffect(() => {
    if (!appUser || !isPartner) return;
    return listenSupplierInvoicesByPartner(appUser.uid, (inv) => {
      setInvoices(inv);
      setCached(invoicesCacheKey, inv);
      setLoaded(true);
    });
  }, [appUser, isPartner, invoicesCacheKey]);

  // 프로젝트명은 관리자가 직접 입력한 자유 텍스트라 기계 번역으로 처리한다 — 다른 화면과
  // 같은 방식(미리 번역된 nameZh 우선, 없으면 즉석 번역). 아래 "미수금 현황" 요약에만 쓴다 —
  // 청구서 작성 폼 안의 프로젝트 선택지는 SupplierInvoiceForm이 스스로 가져온다.
  const zhProjectNames = useZhAutoTranslate(isZh, orders.map((o) => o.linkedProjectName || "").filter(Boolean));
  function trProjectName(name: string): string {
    return zhProjectNames[name] || name;
  }

  // 발주 하나가 선금→잔금처럼 여러 번 나눠 청구될 수 있어서, "청구서에 한 번이라도 담겼는지"가
  // 아니라 "총액 중 이미 청구된 금액이 얼마인지"로 추적해야 한다 — 선금을 청구했다고 그
  // 발주가 더 이상 안 보이면 나중에 잔금을 청구할 방법이 없어진다.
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

  // 아직 발행 전(작성중)인 발주는 협력사 쪽엔 애초에 노출되지 않는다(my-supplier-orders에서도
  // issued만 보여준다) — 여기서도 같은 기준으로 걸러야 "안 보이던 게 갑자기 청구서에 뜨는"
  // 일이 없다.
  const outstandingOrders = orders.filter((o) => o.status === "issued" && remainingOf(o) > 0.009);

  // 프로젝트별 미수금 — 청구서 작성 폼 없이도 전체 현황을 한눈에 보여준다. 이번에 청구할
  // 금액(선금 50%만 등)이 아니라 그 발주에서 아직 못 받은 전체 금액을 보여줘야 "미수금"이라는
  // 말과 맞는다.
  const outstandingByProject = useMemo(() => {
    const map = new Map<string, { name: string; totals: Partial<Record<SupplierCurrency, number>>; kinds: Set<SupplierOrderKind> }>();
    outstandingOrders.forEach((o) => {
      const key = o.linkedProjectId || "__none__";
      const entry = map.get(key) ?? {
        name: o.linkedProjectName ? trProjectName(o.linkedProjectName) : zh(isZh, "프로젝트 미지정"),
        totals: {},
        kinds: new Set<SupplierOrderKind>(),
      };
      entry.totals[o.currency] = (entry.totals[o.currency] ?? 0) + remainingOf(o);
      o.items.forEach((it) => entry.kinds.add(it.orderKind ?? "production"));
      map.set(key, entry);
    });
    return Array.from(map.values());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [outstandingOrders, isZh, zhProjectNames]);

  async function handleDeleteInvoice(inv: SupplierInvoice) {
    if (inv.status !== "submitted") return;
    if (!confirm(zh(isZh, "이 청구서를 삭제할까요?"))) return;
    await deleteSupplierInvoice(inv.id);
  }

  async function handleReportPaidAmount(inv: SupplierInvoice) {
    const amount = paidAmountDrafts[inv.id] ?? inv.paidAmount ?? inv.totalAmount;
    setSavingPaidAmountId(inv.id);
    try {
      await reportSupplierInvoicePaidAmount(inv.id, amount);
    } finally {
      setSavingPaidAmountId(null);
    }
  }

  if (appUser && !isPartner) {
    return <p className="text-sm text-[#86868b]">접근 권한이 없습니다.</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-xl font-semibold text-[#1d1d1f]">
            <span className="h-2 w-2 rounded-full bg-[#1d1d1f]" />
            {zh(isZh, "청구서")}
          </h1>
          <p className="mt-1 pl-4 text-sm text-[#86868b]">{zh(isZh, "발주서를 골라 묶거나 직접 입력해서 청구서를 제출합니다.")}</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#1d1d1f] px-4 text-sm font-medium text-white transition hover:bg-black"
        >
          <Plus size={16} /> {zh(isZh, "청구서 작성")}
        </button>
      </div>

      {outstandingByProject.length > 0 && (
        <div className="rounded-3xl bg-white p-5">
          <p className="mb-3 text-sm font-semibold text-[#1d1d1f]">{zh(isZh, "미수금 현황")}</p>
          <div className="space-y-2">
            {outstandingByProject.map((p, i) => (
              <div key={i} className="flex items-center justify-between gap-2 rounded-2xl bg-[#f5f5f7] px-4 py-2.5 text-sm">
                <span className="flex min-w-0 items-center gap-1.5">
                  <span className="truncate text-[#1d1d1f]">{p.name}</span>
                  {Array.from(p.kinds).map((kind) => (
                    <span key={kind} className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium ${SUPPLIER_ORDER_KIND_BADGE_CLASS[kind]}`}>
                      {zh(isZh, SUPPLIER_ORDER_KIND_LABEL[kind])}
                    </span>
                  ))}
                </span>
                <span className="shrink-0 font-medium text-[#1d1d1f]">
                  {(Object.entries(p.totals) as [SupplierCurrency, number][]).map(([cur, amt]) => formatSupplierMoney(amt, cur)).join(" + ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {showForm && appUser && (
        <SupplierInvoiceForm
          partnerId={appUser.uid}
          partnerName={appUser.name}
          partnerBrandName={appUser.brandName}
          partnerProjectIds={appUser.projectIds ?? []}
          createdByUid={appUser.uid}
          isZh={isZh}
          orders={orders}
          invoices={invoices}
          invoicesLoaded={loaded}
          enableAiDraftHandoff
          onClose={() => setShowForm(false)}
          onCreated={() => setShowForm(false)}
        />
      )}

      {!loaded && <p className="text-sm text-[#86868b]">{zh(isZh, "불러오는 중...")}</p>}
      {loaded && invoices.length === 0 && !showForm && (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#d1d1d6] bg-white py-16 text-center">
          <Receipt size={32} className="mb-3 text-[#d1d1d6]" />
          <p className="text-sm text-[#86868b]">{zh(isZh, "제출한 청구서가 없습니다.")}</p>
        </div>
      )}

      <div className="space-y-3">
        {invoices.map((inv) => (
          <div key={inv.id} className="rounded-3xl bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="flex items-center gap-2 font-semibold text-[#1d1d1f]">
                  {inv.title || inv.invoiceNumber}
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLE[inv.status]}`}>
                    {zh(isZh, SUPPLIER_INVOICE_STATUS_LABEL[inv.status])}
                  </span>
                </p>
                <p className="mt-0.5 text-xs text-[#86868b]">
                  {inv.title ? `${inv.invoiceNumber} · ` : ""}
                  {new Date(inv.submittedAt).toLocaleDateString(isZh ? "zh-CN" : "ko-KR")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-lg font-bold text-[#1d1d1f]">{formatSupplierMoney(inv.totalAmount, inv.currency)}</p>
                {/* 새 탭이 아니라 같은 탭에서 연다 — 전용 인쇄 페이지의 "닫기" 버튼이
                    router.back()이라, 같은 탭 히스토리로 들어가야 닫을 때 이 목록으로
                    그대로 돌아온다. */}
                <Link
                  href={`/supplier-invoices/${inv.id}/print`}
                  className="flex items-center gap-1 rounded-full border border-[#d1d1d6] px-3 py-1.5 text-xs font-medium text-[#1d1d1f] transition hover:border-[#86868b]"
                >
                  <FileText size={12} /> {zh(isZh, "미리보기 / PDF")}
                </Link>
                {inv.status === "submitted" && (
                  <button onClick={() => handleDeleteInvoice(inv)} className="rounded-full p-2 text-[#d1d1d6] hover:bg-red-50 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>
            {inv.status === "paid" && !inv.carriedForward && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#f5f5f7] px-3 py-2">
                <span className="text-xs text-[#86868b]">{zh(isZh, "실제 입금액")}</span>
                <NumberInput
                  value={paidAmountDrafts[inv.id] ?? inv.paidAmount ?? inv.totalAmount}
                  onChange={(n) => setPaidAmountDrafts((prev) => ({ ...prev, [inv.id]: n }))}
                  className="w-28 rounded-lg border border-[#d1d1d6] bg-white px-2 py-1 text-xs text-[#1d1d1f] outline-none focus:border-[#86868b]"
                />
                <button
                  onClick={() => handleReportPaidAmount(inv)}
                  disabled={savingPaidAmountId === inv.id}
                  className="rounded-full bg-[#1d1d1f] px-3 py-1 text-xs font-medium text-white transition hover:bg-black disabled:opacity-50"
                >
                  {savingPaidAmountId === inv.id ? zh(isZh, "저장 중...") : zh(isZh, "확인")}
                </button>
                {typeof inv.paidAmount !== "number" && (
                  <span className="text-xs text-amber-600">{zh(isZh, "실제로 받으신 금액을 입력해주세요")}</span>
                )}
              </div>
            )}
            {inv.status === "paid" && typeof inv.paidAmount === "number" && inv.paidAmount !== inv.totalAmount && inv.carriedForward && (
              <p className={`mt-3 rounded-xl px-3 py-2 text-xs font-medium ${inv.paidAmount < inv.totalAmount ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"}`}>
                {zh(isZh, "실제 입금액")} {formatSupplierMoney(inv.paidAmount, inv.currency)} · {zh(isZh, "다음 청구서에 반영됨")}
              </p>
            )}
            {inv.status === "paid" && inv.receiptUrl && (
              <a href={toProxiedUrl(inv.receiptUrl)} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-green-600 underline underline-offset-2">
                <Receipt size={12} /> {zh(isZh, "영수증 보기")}
              </a>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}
