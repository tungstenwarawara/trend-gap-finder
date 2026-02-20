/**
 * クラス名を結合するユーティリティ
 * 条件付きクラスの適用に使用
 */
export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ')
}
