/**
 * Hello world Native App
 *
 * @format
 */
import React from 'react';
import {View, Text} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import MyText from './components/MyTest/MyTest'; 

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View>
          <Text>Header</Text>
        </View>
        <View>
          <MyText />
          <MyText />
          <MyText />
        </View>
        <View>
          <Text>Footer</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
