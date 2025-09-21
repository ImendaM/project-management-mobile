import { View, Text, TextInput, Pressable, Image } from 'react-native'
import { Link, useRouter } from 'expo-router'
import { useState } from 'react'

function SignUp(){

    const router = useRouter();

    const [form, setForm] = useState({ email: '', password: '', confirmPassword: '' });

    const [message, setMessage] = useState('');

    const handleChange = (name, value) => {
        setForm({ ...form, [name]: value });
    }

    const handleSubmit = async () => {
         if (form.password !== form.confirmPassword){
        setMessage('Passwords need to match!');
      }
      setMessage('');
      try {
        const res = await fetch('http://10.0.2.2:5000/signup', {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: form.email, password: form.password, confirmPassword: form.confirmPassword }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error (data.message);

        setMessage('Registration successful Redirecting...');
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
                <Text className='font-[impact] mt-[70px] text-2xl pl-[10px]'>Sign Up</Text>
                <TextInput 
                KeyBoardType='email-address'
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
                 <TextInput
                autoCorrect={false}
                secureTextEntry={true}
                required
                placeholder='Confirm Password'
                 value={form.confirmPassword}
                onChangeText={(text) => handleChange('confirmPassword', text)}
                className='border-b mt-[45px] pl-[10px] min-w-[200px] focus:outline'
                />
                {message && <Text className='text-red-500'>{message}</Text>}
                <Pressable
                onPress={handleSubmit}
                className='border-[4px] bg-[#62e1e9] font-[helvetica] 
                text-black border-cyan-300 p-[5px] rounded-[20px] min-w-[200px] mt-[30px]'>
                    <Text className='text-center'>Sign Up</Text>
                </Pressable>
                <View className='flex-row mt-[20px]'>
                    <Text className='ml-[10px] pl-[10px] pr-[10px]'>
                        Already a user?
                    </Text>
                    <Link
                    href='/Login'
                    className='underline ml-[8px]'>
                    Login 
                    </Link>
                </View>
            </View>
        </View>
        </>
    )
}

export default SignUp