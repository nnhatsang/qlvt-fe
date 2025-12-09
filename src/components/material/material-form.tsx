'use client';

// 1. Thêm import useMemo
import { useEffect, useMemo } from 'react';
import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

import { useMaterialDialogStore } from '@/stores/material-store';
import { useMaterialMutation } from '@/hooks/use-material';
// Chú ý: Đảm bảo đường dẫn import đúng tên file schema
import { MaterialFormValues, materialSchema } from '@/schema/material.shcema';
import { useGroupMaterialQuery } from '@/hooks/use-group-material';
import { useLevelQuery } from '@/hooks/use-level';
import { EMaterialStatus, EMaterialUnit } from '@/enum/material.enum';

export const MaterialFormSheet = () => {
  const { isOpen, type, data, onClose } = useMaterialDialogStore();
  const { createMutation, updateMutation } = useMaterialMutation();

  const { data: groups, isLoading: isLoadingGroups } = useGroupMaterialQuery(isOpen && type !== 'delete');
  const { data: levels, isLoading: isLoadingLevels } = useLevelQuery(isOpen && type !== 'delete');

  const isCreate = type === 'create';
  const isPending = createMutation.isPending || updateMutation.isPending;

  // 2. Sử dụng Type chuẩn từ Zod (MaterialFormValues) cho defaultValues
  const defaultValues: MaterialFormValues = useMemo(() => {
    return {
      _id: undefined,
      name: '',
      description: '',
      groupId: '',
      levelId: '',
      unit: EMaterialUnit.PIECE,
      quantity: 0,
      status: EMaterialStatus.ACTIVE,
      location: '',
    };
  }, []);

  // 3. Truyền Generic Type tường minh vào useForm để fix lỗi Control/Resolver
  const form = useForm<MaterialFormValues>({
    resolver: zodResolver(materialSchema) as unknown as Resolver<MaterialFormValues>,
    defaultValues: defaultValues,
    mode: 'onChange',
  });

  // Reset form
  useEffect(() => {
    if (isOpen) {
      if (data && type === 'update') {
        form.reset({
          _id: data._id,
          name: data.name,
          description: data.description || '', // Xử lý null/undefined
          // Safe cast để lấy _id từ object nếu cần
          groupId: (data.groupId as any)?._id || (typeof data.groupId === 'string' ? data.groupId : ''),
          levelId: (data.levelId as any)?._id || (typeof data.levelId === 'string' ? data.levelId : ''),
          unit: (data.unit as EMaterialUnit) || EMaterialUnit.PIECE,
          quantity: Number(data.quantity) || 0,
          status: (data.status as EMaterialStatus) || EMaterialStatus.ACTIVE,
          location: data.location,
        });
      } else {
        form.reset(defaultValues);
      }
    }
  }, [isOpen, data, type, form, defaultValues]);

  const onSubmit = (values: MaterialFormValues) => {
    if (isCreate) {
      createMutation.mutate(values, { onSuccess: onClose });
    } else {
      updateMutation.mutate(values, { onSuccess: onClose });
    }
  };

  const isValidType = type === 'create' || type === 'update';
  const showSheet = isOpen && isValidType;

  return (
    <Sheet open={showSheet} onOpenChange={onClose}>
      <SheetContent className="w-full sm:w-[540px] overflow-y-auto px-4">
        {' '}
        <SheetHeader>
          <SheetTitle>{isCreate ? 'Thêm vật tư mới' : 'Cập nhật vật tư'}</SheetTitle>
          <SheetDescription>Nhập đầy đủ thông tin bên dưới.</SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4 pb-10">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tên vật tư</FormLabel>
                  <FormControl>
                    <Input placeholder="VD: Máy tính Dell..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Copy lại phần render còn lại vào đây... */}

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="groupId"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Nhóm vật tư</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder={isLoadingGroups ? 'Đang tải...' : 'Chọn nhóm'} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {groups?.data.items.map((group) => (
                          <SelectItem key={group._id} value={group._id}>
                            {group.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="levelId"
                render={({ field }) => (
                  <FormItem className='w-full'>
                    <FormLabel>Phân cấp</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                      <FormControl>
                        <SelectTrigger className='w-full'>
                          <SelectValue placeholder={isLoadingLevels ? 'Đang tải...' : 'Chọn cấp'} />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {levels?.data?.items.map((level) => (
                          <SelectItem key={level._id} value={level._id}>
                            {level.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="unit"
                render={({ field }) => (
                  <FormItem className="w-full">
                    <FormLabel>Đơn vị tính</FormLabel>
                    <FormControl>
                      <Select onValueChange={(value) => field.onChange(value as EMaterialUnit)} value={field.value}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Chọn đơn vị" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(EMaterialUnit).map((unit) => (
                            <SelectItem key={unit} value={unit}>
                              {unit.charAt(0).toUpperCase() + unit.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="quantity"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Số lượng</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tình trạng</FormLabel>
                    <FormControl>
                      <Select onValueChange={(value) => field.onChange(value as EMaterialStatus)} value={field.value}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Chọn tình trạng" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.values(EMaterialStatus).map((status) => (
                            <SelectItem key={status} value={status}>
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vị trí</FormLabel>
                    <FormControl>
                      <Input placeholder="Kho A, Kệ 2..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ghi chú</FormLabel>
                  <FormControl>
                    <Input placeholder="Nhập ghi chú thêm..." {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="outline" onClick={onClose}>
                Hủy
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Đang xử lý...' : isCreate ? 'Thêm mới' : 'Lưu thay đổi'}
              </Button>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
};
