import { View, Text, Image, TextInput, Pressable } from 'react-native'
import { Link, useRouter } from 'expo-router'
import { useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

function Login(){

    const router = useRouter();
    
        const [form, setForm] = useState({ email: '', password: ''});
    
        const [message, setMessage] = useState('');
    
        const handleChange = (name, value) => {
            setForm({ ...form, [name]: value });
        }
    
        const handleSubmit = async () => {
          setMessage('');
          try {
            const res = await fetch('http://10.0.2.2:5000/login', {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email: form.email, password: form.password }),
            });
    
            const data = await res.json();
            if (!res.ok) throw new Error (data.message);

            await AsyncStorage.setItem('token', data.token);
    
            setMessage('Login successful! Redirecting...');
            setTimeout(() => router.replace('/ProjectsPage'), 1500);
          } catch (err) {
            setMessage(err.message);
          }
        }
    

    return(
        <>
           <View className='bg-gray-300 min-h-screen rounded-[20px] flex-col items-center'>
                    <View>
                        <Image source={require('../public/Project Management Icon Logo.png')}  
                        style={{ height: 100, width: 200 }}/>
                        <Text className='font-[impact] mt-[70px] text-2xl pl-[10px]'>Login</Text>
                        <TextInput 
                        Keyboard='email-address'
                        autoCorrect={false}
                        required
                        placeholder='Email'
                        value={form.email}
                        onChangeText={(text) => handleChange('email', text)}
                        className='border-b mt-[45px] pl-[10px] min-w-[200px] focus:outline'
                        />
                         <TextInput 
                        autoCorrect={false}
                        secureTextEntry={true}
                        required
                        placeholder='Password'
                        value={form.password}
                        onChangeText={(text) => handleChange('password', text)}
                        className='border-b mt-[45px] pl-[10px] min-w-[200px] focus:outline'
                        />
                        {message && <Text className='text-red-500'>{message}</Text>}
                        <Pressable
                        onPress={handleSubmit}
                        className='border-[4px] bg-[#62e1e9] font-[helvetica] 
                        text-black border-cyan-300 p-[5px] rounded-[20px] min-w-[200px] mt-[30px]'>
                            <Text className='text-center'>Login</Text>
                        </Pressable>
                        <View className='flex-row mt-[20px]'>
                            <Text className='ml-[10px] pl-[10px] pr-[10px]'>
                                New user?
                            </Text>
                            <Link
                            href='/SignUp'
                            className='underline ml-[8px]'>
                            Sign Up
                            </Link>
                        </View>
                    </View>
                </View>
        </>
    )
}

export default Login