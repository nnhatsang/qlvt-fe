import { EMaterialStatus, EMaterialUnit } from '@/enum/material.enum';
import { z } from 'zod';

export const materialSchema = z.object({
  _id: z.string().optional(),
  name: z.string().min(1, 'Tên vật tư là bắt buộc'),
  description: z.string(),
  groupId: z.string().min(1, 'Vui lòng chọn nhóm vật tư'),
  levelId: z.string().min(1, 'Vui lòng chọn phân cấp'),
  // unit: z.string().min(1, 'Đơn vị tính là bắt buộc'),
  unit: z.enum(EMaterialUnit, { message: 'Đơn vị tính là bắt buộc' }),
  // SỬA Ở ĐÂY:
  // coerce giúp chuyển string "10" -> number 10
  // default(0) giúp tránh lỗi undefined khi form mới init
  quantity: z.coerce.number().min(0).default(0),
  status: z.enum(EMaterialStatus, { message: 'Tình trạng là bắt buộc' }),
  location: z.string().min(1, 'Vị trí là bắt buộc'),
});

// Xuất type từ schema này để đảm bảo đồng nhất 100%
export type MaterialFormValues = z.infer<typeof materialSchema>;
