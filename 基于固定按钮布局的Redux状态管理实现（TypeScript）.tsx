基于固定按钮布局的Redux状态管理实现（TypeScript）

针对你已完成按钮页面布局的需求，以下是专注于Redux状态管理、按钮权限控制和TypeScript类型定义的实现方案，确保每个按钮的显示状态、活性状态和点击逻辑都能被有效管理。

核心类型定义（TypeScript）

首先定义清晰的类型，涵盖按钮状态和工作流状态：
// src/types/workflow.ts
export enum WorkflowStatus {
  STATUS_1 = 'STATUS_1',
  STATUS_2 = 'STATUS_2',
  STATUS_3 = 'STATUS_3',
  STATUS_4 = 'STATUS_4',
  STATUS_5 = 'STATUS_5',
  STATUS_6 = 'STATUS_6',
  STATUS_7 = 'STATUS_7',
  STATUS_8 = 'STATUS_8',
  STATUS_9 = 'STATUS_9',
  STATUS_10 = 'STATUS_10'
}

export enum ButtonState {
  HIDDEN = 'HIDDEN',       // 隐藏
  VISIBLE_INACTIVE = 'VISIBLE_INACTIVE', // 可见但不可用
  VISIBLE_ACTIVE = 'VISIBLE_ACTIVE' // 可见且可用
}

// 单个按钮状态
export interface ButtonStatus {
  visibility: ButtonState;
  active: boolean;
  lastClicked: number | null; // 最后点击时间
}

// 全局状态
export interface AppState {
  currentWorkflowStatus: WorkflowStatus;
  buttons: {
    [buttonId: string]: ButtonStatus;
  };
}
Redux配置（Action与Reducer）

实现Redux核心逻辑，管理工作流状态和按钮权限：
// src/redux/actions/buttonActions.ts
import { WorkflowStatus, ButtonState } from '../types/workflow';

// 设置工作流状态
export const setWorkflowStatus = (status: WorkflowStatus) => ({
  type: 'SET_WORKFLOW_STATUS' as const,
  payload: status
});

// 更新单个按钮状态
export const updateButtonStatus = (
  buttonId: string,
  visibility: ButtonState,
  active: boolean
) => ({
  type: 'UPDATE_BUTTON_STATUS' as const,
  payload: { buttonId, visibility, active }
});

// 点击按钮事件
export const buttonClicked = (buttonId: string) => ({
  type: 'BUTTON_CLICKED' as const,
  payload: buttonId
});

// 批量更新按钮状态（根据工作流状态）
export const updateButtonsByWorkflow = (
  workflowStatus: WorkflowStatus,
  buttonConfigs: { [buttonId: string]: { visibility: ButtonState; active: boolean } }
) => ({
  type: 'UPDATE_BUTTONS_BY_WORKFLOW' as const,
  payload: { workflowStatus, buttonConfigs }
});

// 类型断言
export type ButtonAction = 
  | ReturnType<typeof setWorkflowStatus>
  | ReturnType<typeof updateButtonStatus>
  | ReturnType<typeof buttonClicked>
  | ReturnType<typeof updateButtonsByWorkflow>;
// src/redux/reducers/buttonReducer.ts
import { ButtonAction, WorkflowStatus, ButtonState } from '../actions/buttonActions';

// 初始化按钮状态（需根据实际按钮ID调整）
const initialButtonStatus: { [buttonId: string]: ButtonStatus } = {
  'BUTTON_1': {
    visibility: ButtonState.VISIBLE_ACTIVE,
    active: true,
    lastClicked: null
  },
  'BUTTON_2': {
    visibility: ButtonState.VISIBLE_INACTIVE,
    active: false,
    lastClicked: null
  },
  'BUTTON_3': {
    visibility: ButtonState.HIDDEN,
    active: false,
    lastClicked: null
  },
  // ... 其他7个按钮的初始状态
  'BUTTON_10': {
    visibility: ButtonState.VISIBLE_ACTIVE,
    active: true,
    lastClicked: null
  }
};

const initialState = {
  currentWorkflowStatus: WorkflowStatus.STATUS_1,
  buttons: initialButtonStatus
};

const buttonReducer = (state = initialState, action: ButtonAction) => {
  switch (action.type) {
    case 'SET_WORKFLOW_STATUS':
      return {
        ...state,
        currentWorkflowStatus: action.payload
      };
      
    case 'UPDATE_BUTTON_STATUS':
      const { buttonId, visibility, active } = action.payload;
      return {
        ...state,
        buttons: {
          ...state.buttons,
          [buttonId]: {
            ...state.buttons[buttonId],
            visibility,
            active
          }
        }
      };
      
    case 'BUTTON_CLICKED':
      return {
        ...state,
        buttons: {
          ...state.buttons,
          [action.payload]: {
            ...state.buttons[action.payload],
            lastClicked: Date.now()
          }
        }
      };
      
    case 'UPDATE_BUTTONS_BY_WORKFLOW':
      const { workflowStatus, buttonConfigs } = action.payload;
      return {
        ...state,
        currentWorkflowStatus: workflowStatus,
        buttons: {
          ...state.buttons,
          ...buttonConfigs
        }
      };
      
    default:
      return state;
  }
};

export default buttonReducer;
按钮状态配置（工作流与按钮映射）

配置不同工作流状态下的按钮显示规则：
// src/config/buttonWorkflowConfig.ts
import { WorkflowStatus, ButtonState } from '../types/workflow';

// 工作流状态与按钮状态的映射配置
export const workflowButtonConfig: {
  [status in WorkflowStatus]: { [buttonId: string]: { visibility: ButtonState; active: boolean } };
} = {
  [WorkflowStatus.STATUS_1]: {
    'BUTTON_1': { visibility: ButtonState.VISIBLE_ACTIVE, active: true },
    'BUTTON_2': { visibility: ButtonState.VISIBLE_INACTIVE, active: false },
    'BUTTON_3': { visibility: ButtonState.HIDDEN, active: false },
    'BUTTON_4': { visibility: ButtonState.HIDDEN, active: false },
    'BUTTON_5': { visibility: ButtonState.HIDDEN, active: false },
    'BUTTON_6': { visibility: ButtonState.HIDDEN, active: false },
    'BUTTON_7': { visibility: ButtonState.HIDDEN, active: false },
    'BUTTON_8': { visibility: ButtonState.HIDDEN, active: false },
    'BUTTON_9': { visibility: ButtonState.HIDDEN, active: false },
    'BUTTON_10': { visibility: ButtonState.HIDDEN, active: false }
  },
  [WorkflowStatus.STATUS_2]: {
    'BUTTON_1': { visibility: ButtonState.VISIBLE_ACTIVE, active: true },
    'BUTTON_2': { visibility: ButtonState.VISIBLE_ACTIVE, active: true },
    'BUTTON_3': { visibility: ButtonState.VISIBLE_INACTIVE, active: false },
    // ... 其他按钮配置
  },
  // ... 其他8个工作流状态的按钮配置
};
组件集成（连接Redux与按钮）

将Redux状态与页面上的固定按钮连接，实现状态控制：
// src/components/ManagedButton.tsx
import React, { useCallback } from 'react';
import { Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { 
  updateButtonStatus, 
  buttonClicked,
  setWorkflowStatus,
  updateButtonsByWorkflow 
} from '../redux/actions/buttonActions';
import { WorkflowStatus, ButtonState } from '../types/workflow';
import { workflowButtonConfig } from '../config/buttonWorkflowConfig';

interface Props {
  buttonId: string;
  onClick?: (status: WorkflowStatus) => void; // 自定义点击回调
}

const ManagedButton: React.FC<Props> = ({ buttonId, onClick }) => {
  const dispatch = useDispatch();
  const currentStatus = useSelector((state: any) => state.buttons.currentWorkflowStatus);
  const buttonStatus = useSelector((state: any) => state.buttons.buttons[buttonId]);
  
  // 状态判断
  const isVisible = buttonStatus.visibility !== ButtonState.HIDDEN;
  const isActive = buttonStatus.active;

  // 点击事件处理
  const handleClick = useCallback(() => {
    if (isActive) {
      // 记录按钮点击
      dispatch(buttonClicked(buttonId));
      
      // 示例：点击后切换工作流状态
      const nextStatus: WorkflowStatus = (() => {
        switch (currentStatus) {
          case WorkflowStatus.STATUS_1: return WorkflowStatus.STATUS_2;
          case WorkflowStatus.STATUS_2: return WorkflowStatus.STATUS_3;
          // ... 其他状态切换逻辑
          default: return WorkflowStatus.STATUS_1;
        }
      })();
      
      // 派发状态更新
      dispatch(setWorkflowStatus(nextStatus));
      
      // 按新状态更新所有按钮
      dispatch(updateButtonsByWorkflow(
        nextStatus,
        workflowButtonConfig[nextStatus]
      ));
      
      // 执行自定义回调
      if (onClick) {
        onClick(nextStatus);
      }
    }
  }, [buttonId, isActive, currentStatus, dispatch, onClick]);

  // 按钮样式（根据状态变化）
  const buttonStyles = {
    display: isVisible ? 'block' : 'none',
    opacity: isActive ? 1 : 0.5,
    cursor: isActive ? 'pointer' : 'not-allowed',
    margin: '8px' // 示例间距，可根据实际布局调整
  };

  return (
    <Button
      variant="contained"
      color="primary"
      disabled={!isActive}
      onClick={handleClick}
      style={buttonStyles}
    >
      {buttonId} {/* 实际应用中替换为你的按钮名称 */}
    </Button>
  );
};

export default ManagedButton;
// src/pages/ButtonWorkflowPage.tsx（页面主组件）
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import ManagedButton from '../components/ManagedButton';
import { WorkflowStatus } from '../types/workflow';

const ButtonWorkflowPage: React.FC = () => {
  const dispatch = useDispatch();
  const currentStatus = useSelector((state: any) => state.buttons.currentWorkflowStatus);
  
  // 页面加载时初始化按钮状态（示例）
  React.useEffect(() => {
    dispatch(updateButtonsByWorkflow(
      WorkflowStatus.STATUS_1,
      workflowButtonConfig[WorkflowStatus.STATUS_1]
    ));
  }, [dispatch]);
  
  // 状态显示区域
  const statusDisplay = (
    <div style={{ fontSize: '18px', fontWeight: 'bold', margin: '20px 0' }}>
      当前工作流状态: {currentStatus}
    </div>
  );

  return (
    <div style={{ padding: '20px' }}>
      <h1>按钮工作流状态管理</h1>
      
      {statusDisplay}
      
      {/* 页面上固定位置的10个按钮（逐个引入） */}
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {/* 按钮1 - 左上角 */}
        <ManagedButton buttonId="BUTTON_1" />
        
        {/* 按钮2 - 右上角 */}
        <ManagedButton buttonId="BUTTON_2" />
        
        {/* 按钮3 - 左中 */}
        <ManagedButton buttonId="BUTTON_3" />
        
        {/* 按钮4 - 右中 */}
        <ManagedButton buttonId="BUTTON_4" />
        
        {/* 按钮5 - 左下角 */}
        <ManagedButton buttonId="BUTTON_5" />
        
        {/* 按钮6 - 右下角 */}
        <ManagedButton buttonId="BUTTON_6" />
        
        {/* 按钮7 - 中间左 */}
        <ManagedButton buttonId="BUTTON_7" />
        
        {/* 按钮8 - 中间右 */}
        <ManagedButton buttonId="BUTTON_8" />
        
        {/* 按钮9 - 顶部中间 */}
        <ManagedButton buttonId="BUTTON_9" />
        
        {/* 按钮10 - 底部中间 */}
        <ManagedButton buttonId="BUTTON_10" />
      </div>
    </div>
  );
};

export default ButtonWorkflowPage;
集成要点说明

1. 固定按钮管理：

◦ 每个按钮通过唯一buttonId标识，在Redux中独立管理状态

◦ ManagedButton组件接收buttonId，从Redux获取对应状态并渲染

2. 状态控制逻辑：

◦ visibility控制按钮显示/隐藏

◦ active控制按钮可用/不可用

◦ lastClicked记录点击时间，可用于日志或状态追踪

3. 工作流与按钮映射：

◦ workflowButtonConfig配置不同工作流状态下的按钮规则

◦ 点击按钮时自动更新工作流状态，并按新状态重置所有按钮权限

4. 灵活性扩展：

◦ 可单独更新某个按钮的状态（updateButtonStatus）

◦ 支持为每个按钮添加自定义点击回调（onClick属性）

◦ 状态变更时自动触发组件重新渲染，更新按钮显示状态

此实现方案假设你已在页面上完成10个按钮的布局，只需将每个按钮替换为ManagedButton组件并传入对应的buttonId即可。通过Redux集中管理所有按钮状态和工作流状态，确保按钮的显示规则、活性状态和点击逻辑都能被有效控制，同时保持代码的可维护性和扩展性。