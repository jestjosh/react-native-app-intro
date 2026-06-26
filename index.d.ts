import * as React from 'react';
import type {
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
  TextStyle,
  ViewStyle,
} from 'react-native';

export interface AppIntroPage {
  title?: string;
  description?: string;
  img?: string | ImageSourcePropType;
  imgStyle?: StyleProp<ImageStyle>;
  backgroundColor?: string;
  fontColor?: string;
  level?: number;
}

export interface AppIntroStyles {
  header?: StyleProp<ViewStyle>;
  pic?: StyleProp<ImageStyle>;
  info?: StyleProp<ViewStyle>;
  slide?: StyleProp<ViewStyle>;
  title?: StyleProp<TextStyle>;
  description?: StyleProp<TextStyle>;
  controllText?: StyleProp<TextStyle>;
  dotStyle?: StyleProp<ViewStyle>;
  activeDotStyle?: StyleProp<ViewStyle>;
  paginationContainer?: StyleProp<ViewStyle>;
  dotContainer?: StyleProp<ViewStyle>;
  btnContainer?: StyleProp<ViewStyle>;
  nextButtonText?: StyleProp<TextStyle>;
  full?: StyleProp<ViewStyle>;
}

export interface AppIntroProps {
  dotColor?: string;
  activeDotColor?: string;
  rightTextColor?: string;
  leftTextColor?: string;
  onSlideChange?: (index: number, total: number) => void;
  onSkipBtnClick?: (index: number) => void;
  onDoneBtnClick?: () => void;
  onNextBtnClick?: (index: number) => void;
  doneBtnLabel?: string | React.ReactElement;
  skipBtnLabel?: string | React.ReactElement;
  nextBtnLabel?: string | React.ReactElement;
  pageArray?: AppIntroPage[];
  customStyles?: AppIntroStyles;
  defaultIndex?: number;
  showSkipButton?: boolean;
  showDoneButton?: boolean;
  showDots?: boolean;
  children?: React.ReactNode;
}

export default class AppIntro extends React.Component<AppIntroProps> {}
