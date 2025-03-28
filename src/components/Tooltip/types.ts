import type { Placement, Options } from '@popperjs/core'
export interface TooltipProps {
  content? : string;
  trigger?: 'hover' | 'click';
  placement?: Placement;   // 文字提示的位置
  manual?: boolean;    // 是否支持手动触发，为true时trigger失效
  popperOptions?: Partial<Options>;  // 其他配置项，里面包括placement，优先级比上面的placement高
  transition?: string;
  openDelay?: number;  // 打开延时
  closeDelay?: number;   // 关闭延时
}

export interface TooltipEmits {
  (e: 'visible-change', value: boolean) : void;
  (e: 'click-outside', value: boolean) : void;
}

export interface TooltipInstance {
  // (e: 'show') : void;
  show: () => void;
  hide: () => void;
}