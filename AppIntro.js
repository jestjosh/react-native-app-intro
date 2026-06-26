import PropTypes from 'prop-types'
import React, { Component } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  View,
  Animated,
  Dimensions,
  Image,
  Platform,
} from 'react-native';
import DoneButton from './components/DoneButton';
import SkipButton from './components/SkipButton';
import RenderDots from './components/Dots';

const windowsWidth = Dimensions.get('window').width;
const windowsHeight = Dimensions.get('window').height;

const mergeStyles = (defaultStyles, customStyles = {}) => {
  const mergedStyles = { ...defaultStyles };

  Object.keys(customStyles || {}).forEach((key) => {
    const defaultStyle = defaultStyles[key];
    const customStyle = customStyles[key];
    const canMerge =
      defaultStyle &&
      customStyle &&
      typeof defaultStyle === 'object' &&
      typeof customStyle === 'object' &&
      !Array.isArray(defaultStyle) &&
      !Array.isArray(customStyle);

    mergedStyles[key] = canMerge ? { ...defaultStyle, ...customStyle } : customStyle;
  });

  return mergedStyles;
};

const defaulStyles = {
  header: {
    flex: 0.52,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 32,
  },
  pic: {
    width: 150,
    height: 150,
  },
  info: {
    flex: 0.48,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 32,
    paddingTop: 8,
  },
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  root: {
    flex: 1,
  },
  pager: {
    flex: 1,
  },
  page: {
    flex: 1,
    width: windowsWidth,
    height: windowsHeight,
  },
  title: {
    color: '#fff',
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '700',
    paddingBottom: 14,
    textAlign: 'center',
  },
  description: {
    color: '#fff',
    fontSize: 17,
    lineHeight: 25,
    opacity: 0.88,
    textAlign: 'center',
  },
  controllText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
  },
  dotStyle: {
    backgroundColor: 'rgba(255,255,255,.3)',
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: 4,
    marginRight: 4,
    marginTop: 7,
    marginBottom: 7,
  },
  activeDotStyle: {
    backgroundColor: '#fff',
    width: 24,
  },
  paginationContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingHorizontal: 20,
  },
  dotContainer: {
    flex: 0.56,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnContainer: {
    flex: 0.22,
    justifyContent: 'center',
    alignItems: 'center',
    height: 48,
  },
  nextButtonText: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '700',
  },
  full: {
    height: 44,
    minWidth: 72,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
}

export default class AppIntro extends Component {
  constructor(props) {
    super(props);

    this.styles = StyleSheet.create(mergeStyles(defaulStyles, props.customStyles));

    this.state = {
      skipFadeOpacity: new Animated.Value(1),
      doneFadeOpacity: new Animated.Value(0),
      nextOpacity: new Animated.Value(1),
      parallax: new Animated.Value(windowsWidth * props.defaultIndex),
      currentIndex: props.defaultIndex,
    };
  }

  componentDidMount() {
    this.updateControlOpacity(this.state.currentIndex, this.getTotal());
    this.setStatusBarForIndex(this.state.currentIndex);
  }

  componentDidUpdate(prevProps) {
    if (prevProps.defaultIndex !== this.props.defaultIndex) {
      this.goToIndex(this.props.defaultIndex, false);
    } else if (prevProps.pageArray !== this.props.pageArray || prevProps.children !== this.props.children) {
      this.updateControlOpacity(this.state.currentIndex, this.getTotal());
    }
  }

  onNextBtnClick = () => {
    const total = this.getTotal();
    if (!total || total < 2) return;

    const nextIndex = Math.min(this.state.currentIndex + 1, total - 1);
    this.goToIndex(nextIndex, true);
    this.props.onNextBtnClick(this.state.currentIndex);
  }

  onScrollEnd = (event) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const nextIndex = Math.round(offsetX / windowsWidth);
    this.setActiveIndex(nextIndex);
  }

  setScrollRef = (ref) => {
    this.scrollView = ref;
  }

  setActiveIndex = (index) => {
    const total = this.getTotal();
    const boundedIndex = Math.max(0, Math.min(index, Math.max(total - 1, 0)));

    if (boundedIndex === this.state.currentIndex) return;

    this.setState({ currentIndex: boundedIndex }, () => {
      this.updateControlOpacity(boundedIndex, total);
      this.setStatusBarForIndex(boundedIndex);
      this.props.onSlideChange(boundedIndex, total);
    });
  }

  setStatusBarForIndex = (index) => {
    if (!this.isToTintStatusBar()) return;

    const page = this.props.pageArray[index];
    if (page && page.backgroundColor) {
      StatusBar.setBackgroundColor(this.shadeStatusBarColor(page.backgroundColor, -0.3), false);
    }
  }

  goToIndex = (index, animated) => {
    const total = this.getTotal();
    const boundedIndex = Math.max(0, Math.min(index, Math.max(total - 1, 0)));

    if (this.scrollView) {
      this.scrollView.scrollTo({ x: boundedIndex * windowsWidth, y: 0, animated });
    }

    this.setActiveIndex(boundedIndex);
  }

  getTotal = () => {
    if (this.props.pageArray && this.props.pageArray.length > 0) {
      return this.props.pageArray.length;
    }

    return React.Children.count(this.props.children);
  }

  updateControlOpacity = (index, total) => {
    const isLastPage = total > 0 && index === total - 1;

    this.setDoneBtnOpacity(isLastPage ? 1 : 0);
    this.setSkipBtnOpacity(isLastPage ? 0 : 1);
    this.setNextOpacity(isLastPage ? 0 : 1);
  }

  setDoneBtnOpacity = (value) => {
    Animated.timing(
      this.state.doneFadeOpacity,
      { toValue: value, useNativeDriver: true },
    ).start();
  }

  setSkipBtnOpacity = (value) => {
    Animated.timing(
      this.state.skipFadeOpacity,
      { toValue: value, useNativeDriver: true },
    ).start();
  }

  setNextOpacity = (value) => {
    Animated.timing(
      this.state.nextOpacity,
      { toValue: value, useNativeDriver: true },
    ).start();
  }
  getTransform = (index, offset, level) => {
    const isFirstPage = index === 0;
    const statRange = isFirstPage ? 0 : windowsWidth * (index - 1);
    const endRange = isFirstPage ? windowsWidth : windowsWidth * index;
    const startOpacity = isFirstPage ? 1 : 0;
    const endOpacity = isFirstPage ? 1 : 1;
    const leftPosition = isFirstPage ? 0 : windowsWidth / 3;
    const rightPosition = isFirstPage ? -windowsWidth / 3 : 0;
    const transform = [{
      transform: [
        {
          translateX: this.state.parallax.interpolate({
            inputRange: [statRange, endRange],
            outputRange: [
              isFirstPage ? leftPosition : leftPosition - (offset * level),
              isFirstPage ? rightPosition + (offset * level) : rightPosition,
            ],
          }),
        }],
    }, {
      opacity: this.state.parallax.interpolate({
        inputRange: [statRange, endRange], outputRange: [startOpacity, endOpacity],
      }),
    }];
    return {
      transform,
    };
  }

  renderPagination = (index, total) => {
    const isDoneBtnShow = index === total - 1;
    const isSkipBtnShow = !isDoneBtnShow;

    return (
      <View style={[this.styles.paginationContainer]}>
        {this.props.showSkipButton ? <SkipButton
          {...this.props}
          {...this.state}
          isSkipBtnShow={isSkipBtnShow}
          styles={this.styles}
          onSkipBtnClick={() => this.props.onSkipBtnClick(index)} /> :
          <View style={this.styles.btnContainer} />
        }
        {this.props.showDots && RenderDots(index, total, {
          ...this.props,
          styles: this.styles
        })}
        {this.props.showDoneButton ? <DoneButton
            {...this.props}
            {...this.state}
            isDoneBtnShow={isDoneBtnShow}
            styles={this.styles}
            onNextBtnClick={this.onNextBtnClick}
            onDoneBtnClick={this.props.onDoneBtnClick} /> :
            <View style={this.styles.btnContainer} />
          }
      </View>
    );
  }

  renderBasicSlidePage = (index, {
    title,
    description,
    img,
    imgStyle,
    backgroundColor,
    fontColor,
    level,
  }) => {
    const AnimatedStyle1 = this.getTransform(index, 10, level);
    const AnimatedStyle2 = this.getTransform(index, 0, level);
    const AnimatedStyle3 = this.getTransform(index, 15, level);
    const imgSource = (typeof img === 'string') ? {uri: img} : img;
    const pageView = (
      <View style={[this.styles.slide, { backgroundColor }]} showsPagination={false} key={index}>
        <Animated.View style={[this.styles.header, ...AnimatedStyle1.transform]}>
          <Image style={imgStyle} source={imgSource} />
        </Animated.View>
        <View style={this.styles.info}>
          <Animated.View style={AnimatedStyle2.transform}>
            <Text style={[this.styles.title, { color: fontColor }]}>{title}</Text>
          </Animated.View>
          <Animated.View style={AnimatedStyle3.transform}>
            <Text style={[this.styles.description, { color: fontColor }]}>{description}</Text>
          </Animated.View>
        </View>
      </View>
    );
    return pageView;
  }

  renderChild = (children, pageIndex, index) => {
    if (!React.isValidElement(children)) {
      return children;
    }

    const level = children.props.level || 0;
    const { transform } = this.getTransform(pageIndex, 10, level);
    const root = children.props.children;
    const nodes = React.Children.map(root, (node, i) => this.renderChild(node, pageIndex, `${index}_${i}`));
    let animatedChild = children;
    if (level !== 0) {
      animatedChild = (
        <Animated.View key={index} style={[children.props.style, transform]}>
          {nodes}
        </Animated.View>
      );
    } else {
      animatedChild = React.cloneElement(children, { key: index }, nodes);
    }
    return animatedChild;
  }

  shadeStatusBarColor(color, percent) {
    const first = parseInt(color.slice(1), 16);
    const black = first & 0x0000FF;
    const green = first >> 8 & 0x00FF;
    const percentage = percent < 0 ? percent * -1 : percent;
    const red = first >> 16;
    const theme = percent < 0 ? 0 : 255;
    const finalColor = (0x1000000 + (Math.round((theme - red) * percentage) + red) * 0x10000 + (Math.round((theme - green) * percentage) + green) * 0x100 + (Math.round((theme - black) * percentage) + black)).toString(16).slice(1);

    return `#${finalColor}`;
  }

  isToTintStatusBar() {
    return this.props.pageArray && this.props.pageArray.length > 0 && Platform.OS === 'android'
  }

  render() {
    const childrens = React.Children.toArray(this.props.children);
    const { pageArray } = this.props;
    let pages = [];
    if (pageArray.length > 0) {
      pages = pageArray.map((page, i) => this.renderBasicSlidePage(i, page));
    } else if (childrens.length > 0) {
      pages = childrens.map((children, i) => this.renderChild(children, i, i));
    }
    const total = pages.length;

    return (
      <View style={this.styles.root}>
        <Animated.ScrollView
          ref={this.setScrollRef}
          style={this.styles.pager}
          horizontal
          pagingEnabled
          bounces={false}
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          contentOffset={{ x: windowsWidth * this.props.defaultIndex, y: 0 }}
          onMomentumScrollEnd={this.onScrollEnd}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: this.state.parallax } } }],
            { useNativeDriver: false }
          )}
        >
          {pages.map((page, index) => (
            <View key={page.key || index} style={this.styles.page}>
              {page}
            </View>
          ))}
        </Animated.ScrollView>
        {total > 0 && this.renderPagination(this.state.currentIndex, total)}
      </View>
    );
  }
}

AppIntro.propTypes = {
  dotColor: PropTypes.string,
  activeDotColor: PropTypes.string,
  rightTextColor: PropTypes.string,
  leftTextColor: PropTypes.string,
  onSlideChange: PropTypes.func,
  onSkipBtnClick: PropTypes.func,
  onDoneBtnClick: PropTypes.func,
  onNextBtnClick: PropTypes.func,
  pageArray: PropTypes.array,
  children: PropTypes.node,
  doneBtnLabel: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.element,
  ]),
  skipBtnLabel: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.element,
  ]),
  nextBtnLabel: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.element,
  ]),
  customStyles: PropTypes.object,
  defaultIndex: PropTypes.number,
  showSkipButton: PropTypes.bool,
  showDoneButton: PropTypes.bool,
  showDots: PropTypes.bool,
};

AppIntro.defaultProps = {
  dotColor: 'rgba(255,255,255,.3)',
  activeDotColor: '#fff',
  rightTextColor: '#fff',
  leftTextColor: '#fff',
  pageArray: [],
  children: null,
  onSlideChange: () => {},
  onSkipBtnClick: () => {},
  onDoneBtnClick: () => {},
  onNextBtnClick: () => {},
  doneBtnLabel: 'Done',
  skipBtnLabel: 'Skip',
  nextBtnLabel: '›',
  customStyles: {},
  defaultIndex: 0,
  showSkipButton: true,
  showDoneButton: true,
  showDots: true
};
