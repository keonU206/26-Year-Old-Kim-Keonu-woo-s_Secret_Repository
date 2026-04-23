import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { AppShell } from "../components/common/AppShell";
import { PageHeader } from "../components/common/PageHeader";
import { CategoryBadge } from "../components/common/CategoryBadge";
import { GradientButton } from "../components/common/GradientButton";
import { EmptyState } from "../components/common/EmptyState";
import { CardSkeleton } from "../components/common/LoadingState";
import { PriceTrendBadge } from "../components/common/PriceTrendBadge";
import { INGREDIENT_CATEGORIES } from "../lib/mock-data";
import {
  useAddIngredient,
  useDeleteIngredient,
  useIngredients,
} from "../hooks/useIngredients";
import type {
  IngredientCategory,
  IngredientUnit,
} from "../types/ingredient";

const EDITABLE_CATEGORIES: IngredientCategory[] = [
  "육류",
  "채소",
  "소스/양념",
  "유제품",
  "기타",
];
const UNITS: IngredientUnit[] = ["kg", "g", "L", "개"];

export default function LowestPricePage() {
  const navigate = useNavigate();
  const { data: ingredients = [], isLoading } = useIngredients();
  const addMutation = useAddIngredient();
  const deleteMutation = useDeleteIngredient();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("전체");
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "육류" as IngredientCategory,
    price: "",
    unit: "kg" as IngredientUnit,
    supplier: "",
  });

  const filtered = ingredients.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "전체" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id: number) => {
    deleteMutation.mutate(id);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.supplier) {
      alert("모든 항목을 입력해주세요.");
      return;
    }

    await addMutation.mutateAsync({
      name: formData.name,
      category: formData.category,
      price: Number.parseInt(formData.price, 10),
      unit: formData.unit,
      supplier: formData.supplier,
    });

    setFormData({
      name: "",
      category: "육류",
      price: "",
      unit: "kg",
      supplier: "",
    });
    setShowAddModal(false);
  };

  return (
    <AppShell variant="main">
      <PageHeader
        title="최저가 재료"
        description="치킨집 필수 재료"
        backTo="/main"
      />

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-4"
      >
        <div className="relative">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="재료 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white border-2 border-[#e2e8f0] focus:border-[#0EA5E9] focus:outline-none transition-colors placeholder:text-[#94a3b8]"
          />
        </div>
      </motion.div>

      {/* Category filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6"
      >
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide lg:flex-wrap lg:overflow-visible">
          {INGREDIENT_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all flex-shrink-0 ${
                selectedCategory === category
                  ? "bg-gradient-to-r from-[#0EA5E9] to-[#38BDF8] text-white shadow-md"
                  : "bg-white text-[#64748b] border-2 border-[#e2e8f0] hover:border-[#0EA5E9]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Add button */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        onClick={() => setShowAddModal(true)}
        className="w-full mb-4 py-3 rounded-xl border-2 border-dashed border-[#0EA5E9] text-[#0EA5E9] font-medium hover:bg-[#F0F9FF] transition-colors flex items-center justify-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        재료 추가
      </motion.button>

      {/* List */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {isLoading ? (
          <CardSkeleton count={4} heightClass="h-32" />
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((ingredient, index) => (
              <motion.div
                key={ingredient.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.03 * index }}
                onClick={() => navigate(`/lowest-price/${ingredient.id}`)}
                className="bg-white rounded-xl p-4 border-2 border-[#e2e8f0] hover:border-[#0EA5E9] hover:shadow-md transition-all cursor-pointer group relative"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <CategoryBadge label={ingredient.category} />
                    </div>
                    <h3 className="font-medium text-[#1e293b] mb-1 truncate">
                      {ingredient.name}
                    </h3>
                    <p className="text-sm text-[#64748b] mb-2">
                      {ingredient.supplier}
                    </p>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-xl font-semibold text-[#0EA5E9]">
                        {ingredient.price.toLocaleString()}원
                      </span>
                      <span className="text-sm text-[#94a3b8]">
                        / {ingredient.unit}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-[#94a3b8]">
                        월 평균 {ingredient.monthlyAvgPrice.toLocaleString()}원
                      </span>
                      <PriceTrendBadge
                        current={ingredient.price}
                        average={ingredient.monthlyAvgPrice}
                      />
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(ingredient.id);
                    }}
                    className="p-2 rounded-lg text-[#94a3b8] hover:text-red-500 hover:bg-red-50 transition-colors"
                    aria-label="삭제"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <svg
                  className="absolute right-4 bottom-4 w-6 h-6 text-[#e2e8f0] group-hover:text-[#0EA5E9] group-hover:translate-x-1 transition-all"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.div>
            ))}
          </div>
        ) : (
          <EmptyState
            title="검색 결과가 없습니다"
            description="다른 검색어나 카테고리를 시도해 보세요."
          />
        )}
      </motion.div>

      {/* Add modal */}
      {showAddModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-end lg:items-center justify-center z-50 p-0 lg:p-6"
          onClick={() => setShowAddModal(false)}
        >
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-t-3xl lg:rounded-2xl w-full max-w-sm lg:max-w-md p-6"
          >
            <div className="w-12 h-1 bg-[#e2e8f0] rounded-full mx-auto mb-6 lg:hidden" />
            <h2 className="text-xl font-semibold text-[#1e293b] mb-4">재료 추가</h2>
            <form onSubmit={handleSubmit}>
              <div className="space-y-3">
                <ModalField label="재료 이름">
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border-2 border-[#e2e8f0] focus:border-[#0EA5E9] focus:outline-none transition-colors"
                  />
                </ModalField>
                <ModalField label="카테고리">
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        category: e.target.value as IngredientCategory,
                      })
                    }
                    className="w-full px-4 py-3.5 rounded-xl bg-white border-2 border-[#e2e8f0] focus:border-[#0EA5E9] focus:outline-none transition-colors"
                  >
                    {EDITABLE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </ModalField>
                <ModalField label="가격">
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border-2 border-[#e2e8f0] focus:border-[#0EA5E9] focus:outline-none transition-colors"
                  />
                </ModalField>
                <ModalField label="단위">
                  <select
                    value={formData.unit}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        unit: e.target.value as IngredientUnit,
                      })
                    }
                    className="w-full px-4 py-3.5 rounded-xl bg-white border-2 border-[#e2e8f0] focus:border-[#0EA5E9] focus:outline-none transition-colors"
                  >
                    {UNITS.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                </ModalField>
                <ModalField label="공급자">
                  <input
                    type="text"
                    value={formData.supplier}
                    onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-white border-2 border-[#e2e8f0] focus:border-[#0EA5E9] focus:outline-none transition-colors"
                  />
                </ModalField>
              </div>
              <div className="mt-6">
                <GradientButton type="submit" disabled={addMutation.isPending}>
                  {addMutation.isPending ? "추가 중..." : "추가하기"}
                </GradientButton>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AppShell>
  );
}

function ModalField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#64748b] mb-1">{label}</label>
      {children}
    </div>
  );
}
