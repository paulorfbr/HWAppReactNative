import React, {useState} from "react";
import { Text } from "react-native";
import style from './style';

const MyText = () => {
    const [text, setText] = useState("Hello, React native World!");
    return <Text onPress={()=> setText("New Text!!")} style={style.text}>{text}</Text>;
}

export default MyText;