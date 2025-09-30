import React, {useEffect} from 'react';
import {SafeAreaView, StyleSheet, Text, View, StatusBar} from 'react-native';
import WebView from 'react-native-webview';

const App = (): JSX.Element => {
  useEffect(() => {
    const testFetch = async () => {
      const response = await fetch('http://10.0.2.2:3001/api/health', {
        credentials: 'include',
      });
      const resData = await response.json();
      console.log('resData', resData);
    };
    testFetch();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <View style={styles.header}>
        <Text style={styles.headerText}>React Native WebView App</Text>
      </View>
      <WebView
        source={{uri: 'http://10.0.2.2:3000'}}
        // incognito={true}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        onError={syntheticEvent => {
          const {nativeEvent} = syntheticEvent;
          console.warn('WebView error: ', nativeEvent);
        }}
        onHttpError={syntheticEvent => {
          const {nativeEvent} = syntheticEvent;
          console.warn('WebView HTTP error: ', nativeEvent);
        }}
        sharedCookiesEnabled={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    paddingHorizontal: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  headerText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  webview: {
    flex: 1,
  },
});

export default App;
