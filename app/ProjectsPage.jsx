import { View, Text, Pressable, Image } from 'react-native'
import { useRouter } from 'expo-router'

function ProjectsPage(){

    const router = useRouter();

    return(
        <>
        <View className='flex-col'>
            <View className='bg-gray-300 flex-row justify-between h-[100px] items-center pt-[10px] pb-[20px]
            pr-[10px] pl-[10px]'>
                <Image source={require('../public/Project Management 2 Logo.png')}
                style={{ height: 50, width: 200 }}/>
            </View>
            <View className='bg-gray-300 flex-col justify-center items-center'>
                <Pressable
                onPress={() => router.replace('/TasksPage')}
                className='bg-black min-h-[400px] min-w-[200px] flex-col items-center justify-center'>
                    <Text className='text-white'>Basic Project</Text>
                </Pressable>
            </View>
        </View>
        </>
    )
}

export default ProjectsPage