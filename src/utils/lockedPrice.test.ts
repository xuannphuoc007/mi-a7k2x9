import { expect, it } from 'vitest'
import { mergeLogs, type PriceLog } from './lockedPrice'

const old: PriceLog = { at: 100, p: [[90, 26270]], g: [], b: [[0, 26270, 26270, 26270, 26270]] }

it('ghép bid/ask với lịch sử cũ chưa có bid/ask', () => {
  const today: PriceLog = { ...old, at: 200, p: [[190, 26280]], q: [[190, 26270, 26290]] }
  expect(mergeLogs(old, today).q).toEqual([[190, 26270, 26290]])
  expect(mergeLogs({ ...old, q: [[90, 26260, 26280]] }, today).q).toEqual([[90, 26260, 26280], [190, 26270, 26290]])
})

it('dữ liệu cũ hoàn toàn không có bid/ask vẫn ghép được', () => {
  expect(mergeLogs(old, { ...old, at: 200 }).q).toEqual([])
})
