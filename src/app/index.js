import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput ,View} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function bin2dec(){
  const [value, setValue] = useState(0)


const inputUpdate = (text) => {
 
const binaryOnly = text.replace(/[^01]/g, "");
if(binaryOnly.length <= 8){
  setValue(binaryOnly)
}
}
const converted = (bin) => {
  return parseInt(bin,2)
}


  return (
   <SafeAreaView>
   <ScrollView>
    <View>
    <Text>
      welcome to Bin2Dec 
    </Text>
</View>
<View>
      <Text>
      enter the number :  
    </Text>
    <TextInput placeholder="eg: 01000111" value={value} onChangeText={inputUpdate} keyboardType="numeric" maxLength={8} />
    <View>
      <Text>conversion in decimal : {converted(value)}</Text>
      
    </View>
    <Pressable onPress={() => setValue(0)}>
      <Text>reset here</Text>
    </Pressable>
</View>

   </ScrollView>


   </SafeAreaView>
  )
}


