const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const Module = require('node:module');
const React = require('react');

const originalLoad = Module._load;
Module._load = function load(request, parent, isMain) {
  if (request === 'react-native') {
    class AnimatedValue {
      constructor(value) {
        this.value = value;
      }

      interpolate(config) {
        return config;
      }
    }

    return {
      StatusBar: {
        setBackgroundColor: () => {},
      },
      StyleSheet: {
        create: (styles) => styles,
      },
      Text: 'Text',
      View: 'View',
      TouchableOpacity: 'TouchableOpacity',
      Animated: {
        Value: AnimatedValue,
        View: 'Animated.View',
        ScrollView: 'Animated.ScrollView',
        event: () => () => {},
        timing: () => ({ start: () => {} }),
      },
      Dimensions: {
        get: () => ({ width: 390, height: 844 }),
      },
      Image: 'Image',
      Platform: {
        OS: 'ios',
      },
    };
  }

  if (request === './components/DoneButton' || request === './components/SkipButton') {
    return () => null;
  }

  return originalLoad.call(this, request, parent, isMain);
};

const babelRegister = require('@babel/register');

(babelRegister.default || babelRegister)({
  extensions: ['.js'],
  ignore: [/node_modules/],
});

const AppIntro = require('../AppIntro').default;

const makeProps = (overrides = {}) => ({
  ...AppIntro.defaultProps,
  ...overrides,
});

describe('AppIntro', () => {
  it('renders a single custom child without requiring an array of children', () => {
    const props = makeProps({
      children: React.createElement('View', { style: { flex: 1 }, level: 0 }),
    });
    const intro = new AppIntro(props);

    assert.doesNotThrow(() => intro.render());
  });

  it('renders without pages when no pageArray or children are provided', () => {
    const intro = new AppIntro(makeProps());

    assert.doesNotThrow(() => intro.render());
  });

  it('renders native paging instead of depending on a swiper component', () => {
    const intro = new AppIntro(makeProps({
      pageArray: [{
        title: 'First',
        description: 'One',
        backgroundColor: '#0F766E',
        fontColor: '#fff',
        level: 10,
      }],
    }));
    const tree = intro.render();

    assert.equal(tree.props.children[0].type, 'Animated.ScrollView');
  });
});
