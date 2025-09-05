/**
 * Hello world Native App
 *
 * @format
 */
import React from 'react';
import {View, Text, Image} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import MyText from './components/MyTest/MyTest'; 
import Item from './components/Item/Item'; 

const App = () => {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View>
          <Text>Header</Text>
          <Image source={require('./assets/images/cake.png')} style={{width: 200, height: 100}} resizeMode='contain' />
        </View>
        <View>
          <MyText />
          <Item name={'Table'} price={'10'} />
          <Item name={'Notebook'} price={'500'} />
        </View>
        <View>
          <Text>Footer</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
