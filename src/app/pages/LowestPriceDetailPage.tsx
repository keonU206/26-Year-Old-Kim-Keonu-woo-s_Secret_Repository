import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { AppShell } from "../components/common/AppShell";
import { PageHeader } from "../components/common/PageHeader";
import { CategoryBadge } from "../components/common/CategoryBadge";
import { Spinner } from "../components/common/LoadingState";
import { GradientButton } from "../components/common/GradientButton";
import { usePriceDetail } from "../hooks/usePriceDetail";
import { useSaveOrderRecord } from "../hooks/useOrderHistory";

export default function LowestPriceDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const ingredientId = Number(id);
  const { data, isLoading } = usePriceDetail(ingredientId);

  const [showOrderConfirm, setShowOrderConfirm] = useState(false);
  const [visitedLink, setVisitedLink] = useState<{
    platform: string;
    price: number;
  } | null>(null);
  const [lastVisited, setLastVisited] = useState<{
    platform: string;
    price: number;
  } | null>(null);
  const [quantity, setQuantity] = useState<string>("1");
  const saveMutation = useSaveOrderRecord();

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden && visitedLink) {
        setLastVisited(visitedLink);
        setShowOrderConfirm(true);
        setVisitedLink(null);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [visitedLink]);

  const handleLinkClick = (platform: string, price: number, url: string) => {
    setVisitedLink({ platform, price });
    window.open(url, "_blank");
  };

  const handleConfirmOrder = async () => {
    if (!data || !lastVisited) return;
    const qty = Number.parseInt(quantity, 10);
    if (!qty || qty <= 0) {
      alert("수량을 올바르게 입력해주세요.");
      return;
    }
    try {
      await saveMutation.mutateAsync({
        ingredientId: data.id,
        ingredientName: data.name,
        platform: lastVisited.platform,
        price: lastVisited.price,
        unit: "kg",
        quantity: qty,
      });
      setShowOrderConfirm(false);
      setQuantity("1");
      navigate("/order?tab=history");
    } catch {
      alert("발주 저장에 실패했습니다.");
    }
  };

  if (isLoading || !data) {
    return (
      <AppShell variant="main">
        <PageHeader title="로딩 중..." backTo="/lowest-price" />
        <Spinner />
      </AppShell>
    );
  }

  const lowestPrice = Math.min(...data.sources.map((s) => s.price));

  return (
    <AppShell variant="main">
      <PageHeader
        title={data.name}
        backTo="/lowest-price"
        description={undefined}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column: image + KAMIS */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <CategoryBadge label={data.category} />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="w-full h-48 lg:h-72 rounded-2xl overflow-hidden bg-white border-2 border-[#e2e8f0]">
              <img
                src={data.image}
                alt={data.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-4 rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#38BDF8] text-white"
          >
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="text-sm font-medium">KAMIS 현재 시세</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold">
                {data.kamisPrice.toLocaleString()}원
              </span>
              <span className="text-sm opacity-90">/ kg</span>
            </div>
            <div className="text-xs opacity-80 mt-2">기준일: {data.kamisDate}</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-4 rounded-xl bg-white border-2 border-[#e2e8f0]"
          >
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-[#0EA5E9] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="flex-1">
                <h3 className="font-semibold text-[#1e293b] mb-2">가격 비교 안내</h3>
                <ul className="space-y-1.5 text-sm text-[#64748b]">
                  <li>• KAMIS: 농산물 유통정보 공식 시세</li>
                  <li>• 온라인 가격: 실시간 크롤링 데이터</li>
                  <li>• 가격은 수시로 변동될 수 있습니다</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right column: platform prices */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-semibold text-[#1e293b] mb-3">온라인 최저가</h2>
          <div className="space-y-3">
            {data.sources.map((source, index) => (
              <motion.div
                key={source.platform}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`bg-white rounded-xl p-4 border-2 transition-all ${
                  source.price === lowestPrice
                    ? "border-[#0EA5E9] shadow-lg shadow-[#0EA5E9]/10"
                    : "border-[#e2e8f0]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#F0F9FF] to-white flex items-center justify-center text-2xl border-2 border-[#e2e8f0]">
                      {source.logo}
                    </div>
                    <div>
                      <div className="font-semibold text-[#1e293b]">{source.platform}</div>
                      {source.price === lowestPrice && (
                        <span className="text-xs px-2 py-0.5 rounded-md bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] text-white">
                          최저가
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-[#0EA5E9]">
                      {source.price.toLocaleString()}원
                    </div>
                    <div className="text-xs text-[#94a3b8]">/ kg</div>
                  </div>
                </div>

                <button
                  onClick={() => handleLinkClick(source.platform, source.price, source.url)}
                  className={`w-full py-2.5 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
                    source.price === lowestPrice
                      ? "bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] text-white hover:shadow-lg"
                      : "bg-[#F0F9FF] text-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-white"
                  }`}
                >
                  <span>구매하러 가기</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Order confirm modal */}
      <AnimatePresence>
        {showOrderConfirm && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-6"
            onClick={() => setShowOrderConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl w-full max-w-sm p-6"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#0EA5E9] to-[#38BDF8] flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>

              <h2 className="text-xl font-semibold text-[#1e293b] text-center mb-2">
                발주 확인
              </h2>
              <p className="text-[#64748b] text-center mb-4">
                해당 상품을 발주 목록에 추가하시겠습니까?
              </p>

              {lastVisited && (
                <div className="mb-4 p-3 rounded-lg bg-[#F0F9FF] border border-[#e2e8f0] text-sm">
                  <div className="flex justify-between text-[#64748b] mb-1">
                    <span>플랫폼</span>
                    <span className="font-medium text-[#1e293b]">{lastVisited.platform}</span>
                  </div>
                  <div className="flex justify-between text-[#64748b]">
                    <span>가격</span>
                    <span className="font-medium text-[#0EA5E9]">
                      {lastVisited.price.toLocaleString()}원
                    </span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <label className="block text-sm text-[#334155] mb-2">수량</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-xl bg-white border-2 border-[#e2e8f0] focus:border-[#0EA5E9] focus:outline-none transition-colors"
                  />
                  <span className="text-[#64748b] font-medium">kg</span>
                </div>
              </div>

              <div className="flex gap-3">
                <GradientButton
                  variant="outline"
                  onClick={() => {
                    setShowOrderConfirm(false);
                    setQuantity("1");
                  }}
                  disabled={saveMutation.isPending}
                >
                  취소
                </GradientButton>
                <GradientButton
                  onClick={handleConfirmOrder}
                  disabled={saveMutation.isPending}
                >
                  {saveMutation.isPending ? "저장 중..." : "발주 추가"}
                </GradientButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
