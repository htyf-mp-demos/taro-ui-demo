import React from 'react';
import { CommonEvent } from '@tarojs/components/types/common';
import { AtSwipeActionProps, AtSwipeActionState } from '../../../types/swipe-action';
export type AtSwipeActionInstance = {
    state: AtSwipeActionState;
    onChange: (e: {
        detail: {
            x: number;
        };
    }) => void;
    onTouchEnd: (e: CommonEvent) => void;
};
declare const AtSwipeAction: React.ForwardRefExoticComponent<AtSwipeActionProps & React.RefAttributes<AtSwipeActionInstance>>;
export default AtSwipeAction;
