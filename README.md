# react-native-app-intro

A standalone React Native onboarding carousel with parallax slide content,
customizable navigation controls, status bar tinting on Android, and simple dot
pagination. It uses React Native's built-in `Animated.ScrollView` paging, so no
third-party carousel dependency is required.

This repository is maintained as its own package. The default branch is `main`.
TypeScript declarations are included.

## Compatibility

- React Native: `>= 0.60.0`
- React: `>= 16.8.0`

## Installation

Install this standalone repo directly:

```bash
npm install github:jestjosh/react-native-app-intro
```

```bash
yarn add https://github.com/jestjosh/react-native-app-intro.git
```

After publishing the standalone 2.x package to npm, consumers can install it
with `npm install react-native-app-intro`.

## Basic Usage

Use `pageArray` when you want quick onboarding screens from plain data. On
Android, the status bar automatically tints to match the active slide.

```javascript
import React, { Component } from 'react';
import { Alert, AppRegistry } from 'react-native';
import AppIntro from 'react-native-app-intro';

class Example extends Component {
  onSkipBtnHandle = (index) => {
    Alert.alert('Skip');
    console.log(index);
  }

  doneBtnHandle = () => {
    Alert.alert('Done');
  }

  nextBtnHandle = (index) => {
    Alert.alert('Next');
    console.log(index);
  }

  onSlideChangeHandle = (index, total) => {
    console.log(index, total);
  }

  render() {
    const pageArray = [{
      title: 'Plan smarter',
      description: 'Keep the important setup steps clear and focused.',
      img: 'https://placehold.co/360x280/png',
      imgStyle: {
        height: 220,
        width: 280,
      },
      backgroundColor: '#0F766E',
      fontColor: '#fff',
      level: 10,
    }, {
      title: 'Stay organized',
      description: 'Guide new users through the app before they start.',
      img: require('../assets/some_image.png'),
      imgStyle: {
        height: 220,
        width: 280,
      },
      backgroundColor: '#334155',
      fontColor: '#fff',
      level: 10,
    }];

    return (
      <AppIntro
        onNextBtnClick={this.nextBtnHandle}
        onDoneBtnClick={this.doneBtnHandle}
        onSkipBtnClick={this.onSkipBtnHandle}
        onSlideChange={this.onSlideChangeHandle}
        pageArray={pageArray}
      />
    );
  }
}

AppRegistry.registerComponent('Example', () => Example);
```

## Custom Slides

Pass React Native views as children when you need a custom layout. Add a
`level` prop to any nested view that should participate in the parallax effect.

```javascript
import React, { Component } from 'react';
import {
  AppRegistry,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AppIntro from 'react-native-app-intro';

const styles = StyleSheet.create({
  slide: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F766E',
    padding: 24,
  },
  text: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
  },
});

class Example extends Component {
  render() {
    return (
      <AppIntro>
        <View style={styles.slide}>
          <View level={10}>
            <Text style={styles.text}>Welcome</Text>
          </View>
          <View level={15}>
            <Text style={styles.text}>Swipe to learn more</Text>
          </View>
        </View>
      </AppIntro>
    );
  }
}

AppRegistry.registerComponent('Example', () => Example);
```

On Android, images inside custom parallax views need explicit width and height.

```javascript
<View
  style={{
    position: 'absolute',
    top: 80,
    left: 30,
    width: windows.width,
    height: windows.height,
  }}
  level={20}
>
  <Image style={{ width: 115, height: 70 }} source={require('./img/intro.png')} />
</View>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dotColor` | `string` | `rgba(255,255,255,.3)` | Inactive dot color. |
| `activeDotColor` | `string` | `#fff` | Active dot color. |
| `rightTextColor` | `string` | `#fff` | Right control text color. |
| `leftTextColor` | `string` | `#fff` | Left control text color. |
| `onSlideChange` | `(index, total) => void` | noop | Called after the active page changes. |
| `onSkipBtnClick` | `(index) => void` | noop | Called when the skip button is pressed. |
| `onDoneBtnClick` | `() => void` | noop | Called when the done button is pressed. |
| `onNextBtnClick` | `(index) => void` | noop | Called when the next button is pressed. |
| `doneBtnLabel` | `string` or `React element` | `Done` | Done control label. |
| `skipBtnLabel` | `string` or `React element` | `Skip` | Skip control label. |
| `nextBtnLabel` | `string` or `React element` | `>` | Next control label. |
| `pageArray` | `array` | `[]` | Data-driven slide definitions. Do not combine with custom children. |
| `defaultIndex` | `number` | `0` | Initial slide index. |
| `showSkipButton` | `boolean` | `true` | Show or hide the skip button. |
| `showDoneButton` | `boolean` | `true` | Show or hide the done button. |
| `showDots` | `boolean` | `true` | Show or hide pagination dots. |
| `customStyles` | `object` | `{}` | Overrides for the internal styles. |

## Slide Data

Each `pageArray` item supports:

| Field | Type | Description |
| --- | --- | --- |
| `title` | `string` | Slide title. |
| `description` | `string` | Slide body copy. |
| `img` | `string` or image source | Remote URL or local `require(...)` image. |
| `imgStyle` | `object` | Image width, height, and other image styles. |
| `backgroundColor` | `string` | Slide background color. |
| `fontColor` | `string` | Title and description text color. |
| `level` | `number` | Parallax intensity. |

## Development

```bash
npm install
npm test
```

The example app lives in `Example/`.
