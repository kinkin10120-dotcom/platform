"use client";

import { ChangeEvent, useEffect, useState } from "react";
import Link from "next/link";
import { Printer, Upload, Download, RotateCcw, ChevronDown, ChevronUp, Pencil, Plus, Trash2, Check, X, FilePlus } from "lucide-react";
import {
  listenAllSupplierInvoices,
  markSupplierInvoicePaid,
  unmarkSupplierInvoicePaid,
  updateSupplierInvoiceItems,
} from "@/lib/firestore/supplierInvoices";
import { listenSupplierOrdersByPartner, formatSupplierMoney } from "@/lib/firestore/supplierOrders";
import { createNotification } from "@/lib/firestore/notifications";
import { listenPartners } from "@/lib/firestore/users";
import { useAuth } from "@/lib/auth-context";
import { AppUser, SupplierInvoice, SupplierInvoiceLineItem, SupplierOrder, SUPPLIER_INVOICE_STATUS_LABEL } from "@/lib/types";
import NumberInput from "@/components/NumberInput";
import SupplierInvoiceForm from "@/components/SupplierInvoiceForm";

const STATUS_STYLE: Record<string, string> = {
  submitted: "bg-amber-50 text-amber-600",
  paid: "bg-green-50 text-green-600",
};

export default function SupplierInvoicesTab() {
  const { appUser } = useAuth();
  const [invoices, setInvoices] = useState<SupplierInvoice[]>([]);
  const [invoicesLoaded, setInvoicesLoaded] = useState(false);
  const [selected, setSelected] = useState<SupplierInvoice | null>(null);
  const [showDone, setShowDone] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  // 협력사가 빠뜨렸거나 잘못 적은 항목을 관리자가 대신 고칠 때 — 제출됨 상태일 때만 연다.
  const [editingItems, setEditingItems] = useState<SupplierInvoiceLineItem[] | null>(null);
  const [savingItems, setSavingItems] = useState(false);

  // 협력사가 바빠서 관리자가 대신 청구서를 만들어둬야 할 때 — 누구 앞으로 만들지부터 고른다.
  const [creatingFor, setCreatingFor] = useState(false);
  const [partners, setPartners] = useState<AppUser[]>([]);
  const [newInvoicePartnerId, setNewInvoicePartnerId] = useState("");
  const [partnerOrders, setPartnerOrders] = useState<SupplierOrder[]>([]);
  // 전체 청구서 목록(invoices)은 이미 위에서 구독하고 있으니, 선택된 협력사 것만 걸러
  // 쓴다 — 리스너를 따로 또 맺지 않는다.
  const partnerInvoices = invoices.filter((inv) => inv.partnerId === newInvoicePartnerId);

  useEffect(() => listenAllSupplierInvoices((all) => { setInvoices(all); setInvoicesLoaded(true); }), []);
  useEffect(() => { if (creatingFor) return listenPartners(setPartners); }, [creatingFor]);

  useEffect(() => {
    if (!newInvoicePartnerId) { setPartnerOrders([]); return; }
    return listenSupplierOrdersByPartner(newInvoicePartnerId, setPartnerOrders);
  }, [newInvoicePartnerId]);

  useEffect(() => {
    if (!selected) return;
    const fresh = invoices.find((i) => i.id === selected.id);
    if (fresh) setSelected(fresh);
  }, [invoices]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    setEditingItems(null);
  }, [selected?.id]);

  async function handleUploadReceipt(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !selected) return;
    setUploading(true);
    setUploadError("");
    setUploadProgress(0);
    try {
      await markSupplierInvoicePaid(selected.id, file, setUploadProgress);
      await createNotification({
        userId: selected.createdBy,
        type: "supplier_invoice_paid",
        supplierInvoiceId: selected.id,
        message: `청구서 ${selected.invoiceNumber} 건이 지급 완료 처리되었습니다.`,
      });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "영수증 업로드에 실패했습니다.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleUnmark() {
    if (!selected) return;
    if (!confirm("지급 완료 처리를 되돌릴까요? 첨부된 영수증도 함께 삭제됩니다.")) return;
    await unmarkSupplierInvoicePaid(selected);
  }

  function startEditingItems() {
    if (!selected) return;
    setEditingItems(selected.items.map((it) => ({ ...it })));
  }

  function patchEditingItem(id: string, patch: Partial<SupplierInvoiceLineItem>) {
    setEditingItems((prev) => prev && prev.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }

  function addEditingItem() {
    setEditingItems((prev) => [...(prev ?? []), { id: `admin-${Date.now()}`, source: "custom", description: "", amount: 0 }]);
  }

  async function saveEditingItems() {
    if (!selected || !editingItems) return;
    setSavingItems(true);
    try {
      await updateSupplierInvoiceItems(selected.id, editingItems.filter((it) => it.description.trim()));
      setEditingItems(null);
    } finally {
      setSavingItems(false);
    }
  }

  const pending = invoices.filter((i) => i.status === "submitted");
  const done = invoices.filter((i) => i.status === "paid");
  const newInvoicePartner = partners.find((p) => p.uid === newInvoicePartnerId) ?? null;

  function openCreateFor() {
    setSelected(null);
    setNewInvoicePartnerId("");
    setCreatingFor(true);
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          onClick={openCreateFor}
          className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#1d1d1f] px-4 text-sm font-medium text-white transition hover:bg-black"
        >
          <FilePlus size={15} /> 청구서 작성 (협력사 대신)
        </button>
      </div>

      {creatingFor && (
        <div className="space-y-4 rounded-3xl bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#1d1d1f]">어느 협력사 앞으로 만들까요?</p>
            <button onClick={() => setCreatingFor(false)} className="rounded-full p-1.5 text-[#d1d1d6] transition hover:bg-[#f5f5f7] hover:text-[#1d1d1f]">
              <X size={15} />
            </button>
          </div>
          <select
            value={newInvoicePartnerId}
            onChange={(e) => setNewInvoicePartnerId(e.target.value)}
            className="w-full rounded-xl border border-[#d1d1d6] bg-white px-3 py-2 text-sm text-[#1d1d1f] outline-none focus:border-[#86868b]"
          >
            <option value="">협력사 선택</option>
            {partners.map((p) => <option key={p.uid} value={p.uid}>{p.name} ({p.email})</option>)}
          </select>

          {newInvoicePartner && appUser && (
            <SupplierInvoiceForm
              key={newInvoicePartner.uid}
              partnerId={newInvoicePartner.uid}
              partnerName={newInvoicePartner.name}
              partnerBrandName={newInvoicePartner.brandName}
              partnerProjectIds={newInvoicePartner.projectIds ?? []}
              createdByUid={appUser.uid}
              isZh={false}
              orders={partnerOrders}
              invoices={partnerInvoices}
              invoicesLoaded={invoicesLoaded}
              onClose={() => setCreatingFor(false)}
              onCreated={() => setCreatingFor(false)}
            />
          )}
        </div>
      )}

    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <div className="space-y-2">
        {pending.length > 0 && <p className="text-xs font-semibold uppercase tracking-wide text-amber-500">제출됨 ({pending.length})</p>}
        {pending.map((inv) => (
          <InvoiceCard key={inv.id} invoice={inv} selected={selected?.id === inv.id} onClick={() => setSelected(inv)} />
        ))}
        {done.length > 0 && (
          <button
            onClick={() => setShowDone((v) => !v)}
            className="mt-4 flex items-center gap-1 text-xs font-medium text-[#86868b] underline underline-offset-2 hover:text-[#1d1d1f]"
          >
            {showDone ? "지급완료 숨기기" : `지급완료 ${done.length}건 숨겨짐 · 보기`}
            {showDone ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        )}
        {showDone && done.map((inv) => (
          <InvoiceCard key={inv.id} invoice={inv} selected={selected?.id === inv.id} onClick={() => setSelected(inv)} />
        ))}
        {invoices.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[#d1d1d6] bg-white p-10 text-center text-sm text-[#86868b]">
            제출된 청구서가 없습니다.
          </div>
        )}
      </div>

      {selected && (
        <div className="space-y-4 self-start rounded-3xl bg-white p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-semibold text-[#1d1d1f]">{(selected.titleKo || selected.title) ?? selected.partnerName}</p>
              <p className="mt-0.5 text-xs text-[#86868b]">
                {(selected.titleKo || selected.title) ? `${selected.partnerName} · ` : ""}
                {selected.invoiceNumber} · {new Date(selected.submittedAt).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLE[selected.status]}`}>
              {SUPPLIER_INVOICE_STATUS_LABEL[selected.status]}
            </span>
          </div>

          {editingItems ? (
            <div className="space-y-1.5 rounded-2xl bg-[#f5f5f7] p-3">
              {editingItems.map((it) => (
                <div key={it.id} className="flex items-center gap-1.5">
                  <input
                    value={it.descriptionKo ?? it.description}
                    onChange={(e) => patchEditingItem(it.id, { descriptionKo: e.target.value, description: it.description || e.target.value })}
                    placeholder="내용"
                    className="min-w-0 flex-1 rounded-lg border border-[#d1d1d6] bg-white px-2.5 py-1 text-xs outline-none focus:border-[#86868b]"
                  />
                  <NumberInput
                    value={it.amount}
                    onChange={(n) => patchEditingItem(it.id, { amount: n })}
                    className="w-24 shrink-0 rounded-lg border border-[#d1d1d6] bg-white px-2.5 py-1 text-xs outline-none focus:border-[#86868b]"
                  />
                  <button
                    onClick={() => setEditingItems((prev) => prev && prev.filter((x) => x.id !== it.id))}
                    className="shrink-0 rounded-full p-1 text-[#d1d1d6] hover:bg-red-50 hover:text-red-500"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              <div className="flex items-center justify-between pt-1">
                <button onClick={addEditingItem} className="flex items-center gap-1 text-xs font-medium text-[#86868b] hover:text-[#1d1d1f]">
                  <Plus size={12} /> 항목 추가
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setEditingItems(null)}
                    className="flex items-center gap-1 rounded-full border border-[#d1d1d6] px-3 py-1 text-xs font-medium text-[#86868b] hover:border-[#86868b]"
                  >
                    <X size={12} /> 취소
                  </button>
                  <button
                    onClick={saveEditingItems}
                    disabled={savingItems}
                    className="flex items-center gap-1 rounded-full bg-[#1d1d1f] px-3 py-1 text-xs font-medium text-white hover:bg-black disabled:opacity-50"
                  >
                    <Check size={12} /> {savingItems ? "저장 중..." : "저장"}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5 rounded-2xl bg-[#f5f5f7] p-3">
              {selected.items.map((it) => (
                <div key={it.id} className="flex items-center justify-between gap-2 text-sm">
                  <div className="min-w-0">
                    <p className="truncate text-[#1d1d1f]">{it.descriptionKo || it.description}</p>
                    {it.linkedProjectName && <p className="text-xs text-[#86868b]">{it.linkedProjectName}{it.soNumber ? ` · ${it.soNumber}` : ""}</p>}
                  </div>
                  <span className="shrink-0 font-medium text-[#1d1d1f]">{formatSupplierMoney(it.amount, selected.currency)}</span>
                </div>
              ))}
              {/* 지급완료된 뒤에는 "지급완료 되돌리기"로 먼저 되돌려야 고칠 수 있다 — 이미
                  정산된 금액을 조용히 바꾸는 경로를 막는다. */}
              {selected.status === "submitted" && (
                <button onClick={startEditingItems} className="flex items-center gap-1 text-xs font-medium text-[#86868b] hover:text-[#1d1d1f]">
                  <Pencil size={11} /> 내가 추가·수정하기
                </button>
              )}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-[#f0f0f0] pt-3">
            <span className="text-sm text-[#86868b]">합계</span>
            <span className="text-lg font-bold text-[#1d1d1f]">{formatSupplierMoney(selected.totalAmount, selected.currency)}</span>
          </div>

          {selected.status === "paid" && (
            typeof selected.paidAmount === "number" ? (
              selected.paidAmount !== selected.totalAmount && (
                <p className={`rounded-xl px-3 py-2 text-xs font-medium ${selected.paidAmount < selected.totalAmount ? "bg-amber-50 text-amber-700" : "bg-blue-50 text-blue-700"}`}>
                  실제 입금액 {formatSupplierMoney(selected.paidAmount, selected.currency)}
                  {" · "}
                  {selected.paidAmount < selected.totalAmount
                    ? `미납 ${formatSupplierMoney(selected.totalAmount - selected.paidAmount, selected.currency)}`
                    : `초과입금 ${formatSupplierMoney(selected.paidAmount - selected.totalAmount, selected.currency)}`}
                  {selected.carriedForward && " · 다음 청구서에 반영됨"}
                </p>
              )
            ) : (
              <p className="rounded-xl bg-[#f5f5f7] px-3 py-2 text-xs text-[#86868b]">
                실제 입금액 — 협력사 확인 대기 중 (협력사가 직접 입력합니다)
              </p>
            )
          )}

          {(selected.memoKo || selected.memo) && (
            <p className="rounded-xl bg-[#f5f5f7] px-3 py-2 text-xs text-[#86868b]">{selected.memoKo || selected.memo}</p>
          )}

          <div className="flex flex-wrap gap-2 border-t border-[#f0f0f0] pt-4">
            <Link
              href={`/supplier-invoices/${selected.id}/print`}
              className="flex items-center gap-1.5 rounded-full bg-[#1d1d1f] px-5 py-2 text-xs font-medium text-white transition hover:bg-black"
            >
              <Printer size={14} /> 청구서 보기 / PDF
            </Link>

            {selected.status === "submitted" ? (
              <label className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#d1d1d6] px-4 py-2 text-xs font-medium text-[#1d1d1f] transition hover:border-[#86868b]">
                <Upload size={13} /> {uploading ? `업로드 중... ${uploadProgress}%` : "영수증 첨부하고 지급완료 처리"}
                <input type="file" className="hidden" onChange={handleUploadReceipt} disabled={uploading} />
              </label>
            ) : (
              <>
                {selected.receiptUrl && (
                  <a
                    href={selected.receiptUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 rounded-full border border-[#d1d1d6] px-4 py-2 text-xs font-medium text-[#1d1d1f] transition hover:border-[#86868b]"
                  >
                    <Download size={13} /> {selected.receiptName ?? "영수증 보기"}
                  </a>
                )}
                <button
                  onClick={handleUnmark}
                  className="flex items-center gap-1.5 rounded-full border border-[#d1d1d6] px-4 py-2 text-xs font-medium text-[#86868b] transition hover:border-amber-500 hover:text-amber-600"
                >
                  <RotateCcw size={13} /> 지급완료 되돌리기
                </button>
              </>
            )}
          </div>
          {uploadError && <p className="text-xs text-red-500">{uploadError}</p>}
        </div>
      )}
    </div>
    </div>
  );
}

function InvoiceCard({ invoice, selected, onClick }: { invoice: SupplierInvoice; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`block w-full rounded-2xl p-4 text-left transition ${selected ? "bg-[#1d1d1f] text-white" : "bg-white text-[#1d1d1f] hover:bg-[#f5f5f7]"}`}
    >
      <div className="flex items-center justify-between gap-2">
        <p className="truncate font-medium">{(invoice.titleKo || invoice.title) ?? invoice.partnerName}</p>
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${selected ? "bg-white/20 text-white" : STATUS_STYLE[invoice.status]}`}>
          {SUPPLIER_INVOICE_STATUS_LABEL[invoice.status]}
        </span>
      </div>
      <p className={`mt-1 text-xs ${selected ? "text-white/70" : "text-[#86868b]"}`}>
        {invoice.partnerName} · {invoice.invoiceNumber}
      </p>
      <p className={`mt-1.5 text-sm font-semibold ${selected ? "text-white" : "text-[#1d1d1f]"}`}>
        {formatSupplierMoney(invoice.totalAmount, invoice.currency)}
      </p>
    </button>
  );
}
