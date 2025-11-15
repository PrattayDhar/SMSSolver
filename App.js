import React, { useEffect, useState } from "react";
import { SafeAreaView, Text, TextInput, Button, Alert, View } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import axios from 'axios';

const SERVER = Constants.manifest?.extra?.SERVER_URL || "http://192.168.240.67:5000/otp";

export default function App() {
  const [phoneId, setPhoneId] = useState("");
  const [lastOtp, setLastOtp] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem("phone_id");
        if (saved) setPhoneId(saved);
      } catch (e) {}
    })();
  }, []);

  useEffect(() => {
    const t = setInterval(async () => {
      try {
        const r = await axios.get("http://192.168.240.67:5000/latest_otp");
        if (r.data && r.data[phoneId]) {
          setLastOtp(r.data[phoneId].otp);
        }
      } catch (e) { }
    }, 5000);
    return () => clearInterval(t);
  }, [phoneId]);

  const save = async () => {
    try {
      await AsyncStorage.setItem("phone_id", phoneId);
      Alert.alert("Saved", `phone_id set to ${phoneId}. Restart app if needed.`);
    } catch (e) {
      Alert.alert("Error", "Could not save phone_id");
    }
  };

  return (
    <SafeAreaView style={{flex:1, padding:18}}>
      <Text style={{fontSize:20, fontWeight:'bold', marginBottom:12}}>SMSSolver</Text>
      <Text>Server: {SERVER}</Text>
      <TextInput
        placeholder="Enter phone id (GP / BL / ROBI / TT)"
        value={phoneId}
        onChangeText={setPhoneId}
        style={{borderWidth:1, padding:8, marginTop:12}}
      />
      <View style={{height:8}} />
      <Button title="Save phone_id" onPress={save} />
      <View style={{height:12}} />
      <Text>Last OTP for this phone: {lastOtp || "None yet"}</Text>
      <Text style={{marginTop:12, color:'#666'}}>Note: SMS forwarding handled by native Android receiver.</Text>
    </SafeAreaView>
  );
}
