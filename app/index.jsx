import { Text, View, Pressable, Image } from "react-native";
import { useRouter } from 'expo-router'

export default function Index() {

  const router = useRouter();

  return (
    <View>
      <View className='bg-gray-300 flex-row justify-between h-[100px] items-center pr-[10px] pl-[10px]'>
        <Pressable
        onPress={() => router.replace('/SignUp')}
        className='bg-cyan-300 font-[helvetica] border-[2px]-cyan-300 rounded-[20px] p-[5px]'>
          <Text>SIGN UP</Text>
        </Pressable>
        <Image source={require('../public/Project Management 2 Logo.png')} style={{ height: 50, width: 200 }}/>
        <Pressable
        onPress={() => router.replace('/Login')}
       className='bg-cyan-300 font-[helvetica] border-[2px]-cyan-300 rounded-[20px] p-[5px]'>
          <Text>LOGIN</Text>
        </Pressable>
      </View>
      <View className='pt-[50px] pb-[100px]'>
        <View className='flex-row'>
          <Image source={require('../public/Projects Image.png')} 
          style={{ height: 150, width: 150, marginLeft: 10 }}/>
          <View className='mr-auto flex-col'>
            <Text className='font-[lato] text-2xl'>Manage Your Projects</Text>
            <Text>Your all-in-one 
                    project {'\n'} management platform {'\n'}
                    to plan, collaborate, and {'\n'}
                    track progress — so your team {'\n'}
                    can focus on what matters most.</Text>
          </View>
        </View>
         <View className='flex-row justify-between'>
          <View className='ml-[10px] flex-col'>
            <Text className='font-[lato] text-2xl'>Create Tasks</Text>
            <Text>Plan with ease. {'\n'}
                Break down big ideas into {'\n'}
                manageable tasks.</Text>
          </View>
           <Image source={require('../public/Tasks Image.png')} 
          style={{ height: 150, width: 150, marginRight: 10 }}/>
        </View>
      </View>
      <View className='min-h-[300px] bg-gray-300 flex-col items-center pt-[50px]'>
        <Image source={require('../public/Project Management Logo.png')} style={{ height: 50, width: 200 }}/>
        <View className='flex-row gap-[10px] pt-[10px]'>
          <Pressable
          onPress={() => router.replace('/SignUp')}
          className='bg-cyan-300 font-[helvetica] border-[2px]-cyan-300 p-[10px] rounded-[20px]'>
            <Text>SIGN UP</Text>
          </Pressable>
           <Pressable
          onPress={() => router.replace('/Login')}
          className='bg-cyan-300 font-[helvetica] border-[2px]-cyan-300 p-[10px] rounded-[20px]'>
            <Text>LOGIN</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
