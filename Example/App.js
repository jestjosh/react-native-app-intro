import React, { useMemo } from 'react';
import { Alert, StyleSheet } from 'react-native';
import AppIntro from 'react-native-app-intro';

const styles = StyleSheet.create({
  slide: {
    paddingHorizontal: 28,
    paddingVertical: 32,
  },
  header: {
    flex: 0.56,
    paddingTop: 48,
  },
  info: {
    flex: 0.44,
    paddingHorizontal: 28,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
    textAlign: 'center',
    paddingBottom: 12,
  },
  description: {
    fontSize: 17,
    lineHeight: 26,
    textAlign: 'center',
    opacity: 0.9,
  },
  controllText: {
    fontSize: 15,
    fontWeight: '700',
  },
  nextButtonText: {
    fontSize: 24,
    fontWeight: '800',
  },
  dotStyle: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  activeDotStyle: {
    width: 28,
    backgroundColor: '#fff',
  },
});

const App = () => {
  const pages = useMemo(() => ([
    {
      title: 'Launch faster',
      description: 'Introduce the core value of your app with focused, swipeable onboarding.',
      img: require('./img/1/c1.png'),
      imgStyle: {
        width: 260,
        height: 218,
        resizeMode: 'contain',
      },
      backgroundColor: '#0F766E',
      fontColor: '#FFFFFF',
      level: 9,
    },
    {
      title: 'Guide decisions',
      description: 'Use short pages, clear imagery, and soft motion to help new users start.',
      img: require('./img/2/1.png'),
      imgStyle: {
        width: 260,
        height: 218,
        resizeMode: 'contain',
      },
      backgroundColor: '#334155',
      fontColor: '#FFFFFF',
      level: 12,
    },
    {
      title: 'Finish cleanly',
      description: 'Keep actions simple with skip, next, and done controls that match your brand.',
      img: require('./img/3/1.png'),
      imgStyle: {
        width: 260,
        height: 218,
        resizeMode: 'contain',
      },
      backgroundColor: '#7C3AED',
      fontColor: '#FFFFFF',
      level: 10,
    },
  ]), []);

  return (
    <AppIntro
      pageArray={pages}
      customStyles={styles}
      onSkipBtnClick={(index) => Alert.alert('Skipped', `Stopped on page ${index + 1}`)}
      onNextBtnClick={(index) => console.log('Next from page', index + 1)}
      onDoneBtnClick={() => Alert.alert('Done', 'Onboarding complete')}
      onSlideChange={(index, total) => console.log('Slide', index + 1, 'of', total)}
    />
  );
};

export default App;
