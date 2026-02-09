export enum OrderLogTypeEnum {
  SUCCESS = 1,
  ERROR = 2,
  INFO = 3,
}

export function orderLogTypeLabel(orderLogTypeId: OrderLogTypeEnum): string {
  const labels: Partial<Record<OrderLogTypeEnum, string>> = {
    [OrderLogTypeEnum.SUCCESS]: 'SUCCESS',
    [OrderLogTypeEnum.ERROR]: 'ERROR',
    [OrderLogTypeEnum.INFO]: 'INFO',
  };
  return labels[orderLogTypeId] ?? '';
}
