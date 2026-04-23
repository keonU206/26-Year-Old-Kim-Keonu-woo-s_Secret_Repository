import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useSearchParams } from "react-router";
import { AppShell } from "../components/common/AppShell";
import { PageHeader } from "../components/common/PageHeader";
import { CategoryBadge } from "../components/common/CategoryBadge";
import { GradientButton } from "../components/common/GradientButton";
import { CardSkeleton, Spinner } from "../components/common/LoadingState";
import { EmptyState } from "../components/common/EmptyState";
import { PriceChart } from "../components/common/PriceChart";
import { useLowStock } from "../hooks/useLowStock";
import { usePriceHistory } from "../hooks/usePriceHistory";
import {
  useDeleteOrderRecord,
  useOrderHistory,
} from "../hooks/useOrderHistory";
import type { LowStockItem, OrderRecord, UrgencyLevel } from "../types/order";

type TabKey = "low-stock" | "history";

export default function OrderPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: items = [], isLoading } = useLowStock();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const activeTab: TabKey =
    searchParams.get("tab") === "history" ? "history" : "low-stock";

  const setActiveTab = (tab: TabKey) => {
    const next = new URLSearchParams(searchParams);
    if (tab === "history") next.set("tab", "history");
    else next.delete("tab");
    setSearchParams(next);
  };

  useEffect(() => {
    if (selectedId === null && items.length > 0) {
      setSelectedId(items[0].id);
    }
  }, [items, selectedId]);

  const [showNotification, setShowNotification] = useState(false);
  const [notificationType, setNotificationType] = useState<"opening" | "closing">(
    "opening",
  );

  useEffect(() => {
    const checkTimeNotification = () => {
      const now = new Date();
      const hour = now.getHours();
      const minute = now.getMinutes();
      if (hour === 9 && minute === 0) {
        setNotificationType("opening");
        setShowNotification(true);
      }
      if (hour === 22 && minute === 0) {
        setNotificationType("closing");
        setShowNotification(true);
      }
    };
    checkTimeNotification();
    const interval = setInterval(checkTimeNotification, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }, []);

  const highCount = items.filter((i) => i.urgencyLevel === "high").length;
  const highItems = items.filter((i) => i.urgencyLevel === "high").slice(0, 3);
  const selectedItem = items.find((i) => i.id === selectedId) ?? null;

  return (
    <AppShell variant="main">
      <PageHeader
        title="발주 관리"
        description="재고가 부족한 상품을 확인하세요"
        backTo="/main"
      />

      {/* Alert card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-6 p-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white"
      >
        <div className="flex items-start gap-3">
          <svg className="w-6 h-6 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <div className="flex-1">
            <h3 className="font-semibold mb-1">긴급 발주 필요</h3>
            <p className="text-sm opacity-90">
              재고가 심각하게 부족한 상품이 {highCount}개 있습니다
            </p>
          </div>
          <button
            onClick={() => setShowNotification(true)}
            className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
            aria-label="알림 열기"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </button>
        </div>
      </motion.div>

      {/* Price trend section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mb-6 p-5 rounded-2xl bg-white border-2 border-[#e2e8f0]"
      >
        <div className="flex items-start justify-between gap-3 mb-4 flex-wrap">
          <div>
            <h2 className="text-lg font-semibold text-[#1e293b] mb-1">
              가격 추세
            </h2>
            <p className="text-sm text-[#64748b]">
              최근 30일 가격 변동과 평균값을 비교합니다
            </p>
          </div>
          <select
            value={selectedId ?? ""}
            onChange={(e) => setSelectedId(Number(e.target.value))}
            className="px-4 py-2.5 rounded-xl bg-white border-2 border-[#e2e8f0] focus:border-[#0EA5E9] focus:outline-none text-[#1e293b] min-w-[180px]"
          >
            {items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
        <PriceTrendSection selectedItem={selectedItem} />
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-4"
      >
        <div className="inline-flex bg-white border-2 border-[#e2e8f0] rounded-xl p-1">
          <TabButton
            active={activeTab === "low-stock"}
            onClick={() => setActiveTab("low-stock")}
          >
            재고 부족 TOP 5
          </TabButton>
          <TabButton
            active={activeTab === "history"}
            onClick={() => setActiveTab("history")}
          >
            발주 기록
          </TabButton>
        </div>
      </motion.div>

      {activeTab === "low-stock" ? (
        <LowStockTab
          items={items}
          isLoading={isLoading}
          selectedId={selectedId}
          onSelect={(id) => setSelectedId(id)}
          onNavigateToDetail={(id) => navigate(`/lowest-price/${id}`)}
        />
      ) : (
        <HistoryTab />
      )}

      {/* Notification modal */}
      <AnimatePresence>
        {showNotification && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6"
            onClick={() => setShowNotification(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl w-full max-w-sm p-6"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-[#1e293b] text-center mb-2">
                {notificationType === "opening" ? "🌅 오픈 시간 알림" : "🌙 마감 후 알림"}
              </h2>
              <p className="text-[#64748b] text-center mb-4">
                {notificationType === "opening"
                  ? "재고가 부족한 상품을 확인하세요"
                  : "오늘 발주할 상품을 확인하세요"}
              </p>
              <div className="mb-6 p-3 rounded-lg bg-[#FFF7ED] border border-orange-200">
                <div className="text-sm font-semibold text-orange-700 mb-2">
                  긴급 발주 필요 ({highCount}개)
                </div>
                <div className="space-y-1">
                  {highItems.map((item) => (
                    <div
                      key={item.id}
                      className="text-xs text-orange-600 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                      <span>
                        {item.name} - {getStockPercentage(item)}% 남음
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <GradientButton
                  variant="outline"
                  onClick={() => setShowNotification(false)}
                >
                  나중에
                </GradientButton>
                <GradientButton onClick={() => setShowNotification(false)}>
                  확인하기
                </GradientButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
        active
          ? "bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] text-white shadow-md"
          : "text-[#64748b] hover:text-[#0EA5E9]"
      }`}
    >
      {children}
    </button>
  );
}

function PriceTrendSection({
  selectedItem,
}: {
  selectedItem: LowStockItem | null;
}) {
  const { history, averages, isLoading } = usePriceHistory(selectedItem?.id);

  if (!selectedItem) {
    return (
      <EmptyState title="재료를 선택해주세요" />
    );
  }

  if (isLoading || history.length === 0) {
    return <Spinner />;
  }

  return (
    <PriceChart
      history={history}
      monthly={averages.monthly}
      weekly={averages.weekly}
      current={averages.current}
    />
  );
}

function LowStockTab({
  items,
  isLoading,
  selectedId,
  onSelect,
  onNavigateToDetail,
}: {
  items: LowStockItem[];
  isLoading: boolean;
  selectedId: number | null;
  onSelect: (id: number) => void;
  onNavigateToDetail: (id: number) => void;
}) {
  if (isLoading) {
    return <CardSkeleton count={3} heightClass="h-40" />;
  }

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {items.map((item, index) => (
          <StockCard
            key={item.id}
            item={item}
            index={index}
            isSelected={item.id === selectedId}
            onClick={() => onSelect(item.id)}
            onDetailClick={() => onNavigateToDetail(item.id)}
          />
        ))}
      </div>

      {/* Info */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 p-4 rounded-xl bg-white border-2 border-[#e2e8f0]"
      >
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-[#0EA5E9] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="flex-1">
            <h3 className="font-semibold text-[#1e293b] mb-2">발주 알림 안내</h3>
            <ul className="space-y-1.5 text-sm text-[#64748b]">
              <li>• 오픈 시간에 부족한 재고 알림을 받습니다</li>
              <li>• 마감 후 다시 발주 알림이 전송됩니다</li>
              <li>• 재고율 30% 미만 시 긴급 알림이 표시됩니다</li>
              <li>• 카드를 클릭하면 상단 차트가 해당 제품으로 바뀝니다</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function StockCard({
  item,
  index,
  isSelected,
  onClick,
  onDetailClick,
}: {
  item: LowStockItem;
  index: number;
  isSelected: boolean;
  onClick: () => void;
  onDetailClick: () => void;
}) {
  const stockPercentage = getStockPercentage(item);
  const urgencyBadge = getUrgencyBadge(item.urgencyLevel);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.08 * index }}
      onClick={onClick}
      className={`bg-white rounded-xl p-4 border-2 transition-all cursor-pointer group relative ${
        isSelected
          ? "border-[#0EA5E9] shadow-lg shadow-[#0EA5E9]/10"
          : "border-[#e2e8f0] hover:border-[#0EA5E9] hover:shadow-md"
      }`}
    >
      <div className="absolute -left-2 -top-2 w-8 h-8 rounded-full bg-gradient-to-br from-[#0EA5E9] to-[#38BDF8] flex items-center justify-center text-white font-bold text-sm shadow-lg">
        {index + 1}
      </div>

      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <CategoryBadge label={urgencyBadge.label} tone={urgencyBadge.tone} />
            <CategoryBadge label={item.category} />
          </div>
          <h3 className="font-semibold text-[#1e293b] mb-1 truncate">{item.name}</h3>
          <div className="flex items-baseline gap-2 text-sm">
            <span className="text-red-500 font-semibold">
              현재: {item.currentStock}
              {item.unit}
            </span>
            <span className="text-[#94a3b8]">
              / 권장: {item.optimalStock}
              {item.unit}
            </span>
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-bold text-red-500">{stockPercentage}%</div>
          <div className="text-xs text-[#94a3b8]">재고율</div>
        </div>
      </div>

      <div className="mb-3">
        <div className="h-2 bg-[#f1f5f9] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${stockPercentage}%` }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
            className={`h-full bg-gradient-to-r ${getUrgencyColor(item.urgencyLevel)}`}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#94a3b8] pt-3 border-t border-[#e2e8f0]">
        <span>마지막 발주: {item.lastOrdered}</span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDetailClick();
          }}
          className="flex items-center gap-1 text-[#0EA5E9] hover:underline"
        >
          <span>최저가 확인</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
}

function HistoryTab() {
  const { data: history = [], isLoading } = useOrderHistory();
  const deleteMutation = useDeleteOrderRecord();

  const grouped = useMemo(() => groupByDate(history), [history]);

  if (isLoading) {
    return <CardSkeleton count={3} heightClass="h-28" />;
  }

  if (history.length === 0) {
    return (
      <EmptyState
        title="아직 발주 기록이 없습니다"
        description="최저가 상세 페이지에서 발주를 추가해 보세요."
      />
    );
  }

  const handleDelete = (id: number) => {
    if (confirm("이 발주 기록을 삭제하시겠습니까?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="space-y-6">
      {grouped.map(({ label, sublabel, records }) => (
        <div key={label}>
          <div className="flex items-baseline gap-2 mb-3">
            <h3 className="text-base font-semibold text-[#1e293b]">{label}</h3>
            {sublabel && (
              <span className="text-xs text-[#94a3b8]">{sublabel}</span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {records.map((record, i) => (
              <motion.div
                key={record.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * i }}
                className="bg-white rounded-xl p-4 border-2 border-[#e2e8f0] hover:border-[#0EA5E9] transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <CategoryBadge label={record.platform} />
                      <span className="text-xs text-[#94a3b8]">
                        {formatTime(record.orderedAt)}
                      </span>
                    </div>
                    <h4 className="font-semibold text-[#1e293b] mb-1 truncate">
                      {record.ingredientName}
                    </h4>
                    <div className="text-sm text-[#64748b] mb-1">
                      단가 {record.price.toLocaleString()}원 × {record.quantity}
                      {record.unit}
                    </div>
                    <div className="text-sm font-semibold text-[#0EA5E9]">
                      소계 {(record.price * record.quantity).toLocaleString()}원
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(record.id)}
                    className="p-2 rounded-lg text-[#94a3b8] hover:text-red-500 hover:bg-red-50 transition-colors"
                    aria-label="삭제"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

interface GroupedHistory {
  label: string;
  sublabel?: string;
  records: OrderRecord[];
}

function groupByDate(history: OrderRecord[]): GroupedHistory[] {
  const groups = new Map<string, OrderRecord[]>();
  for (const r of history) {
    const key = r.orderedAt.slice(0, 10);
    const arr = groups.get(key) ?? [];
    arr.push(r);
    groups.set(key, arr);
  }

  const todayKey = new Date().toISOString().slice(0, 10);
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);

  return [...groups.entries()]
    .sort(([a], [b]) => (a < b ? 1 : -1))
    .map(([key, records]) => {
      let sublabel: string | undefined;
      if (key === todayKey) sublabel = "오늘";
      else if (key === yesterdayKey) sublabel = "어제";
      return { label: key, sublabel, records };
    });
}

function formatTime(iso: string) {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function getStockPercentage(item: LowStockItem) {
  return Math.round((item.currentStock / item.optimalStock) * 100);
}

function getUrgencyColor(level: UrgencyLevel) {
  switch (level) {
    case "high":
      return "from-red-500 to-orange-500";
    case "medium":
      return "from-orange-500 to-yellow-500";
    default:
      return "from-yellow-500 to-green-500";
  }
}

function getUrgencyBadge(level: UrgencyLevel): {
  label: string;
  tone: "danger" | "warning" | "success";
} {
  switch (level) {
    case "high":
      return { label: "긴급", tone: "danger" };
    case "medium":
      return { label: "주의", tone: "warning" };
    default:
      return { label: "보통", tone: "success" };
  }
}
