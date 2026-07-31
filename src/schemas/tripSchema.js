import { z } from 'zod'

export const createTripSchema = z.object({
  name: z.string().trim().min(1, 'Nhập tên chuyến đi'),
  members: z
    .array(z.object({ name: z.string().trim().min(1, 'Nhập tên thành viên') }))
    .min(2, 'Cần ít nhất 2 thành viên'),
})
