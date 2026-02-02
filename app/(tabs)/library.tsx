import React from 'react';
import { View, Text, TextInput, ScrollView, Pressable, ImageBackground, Alert } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { generateWorkout } from '@/utils/aiGenerator';
import { useRouter } from 'expo-router';

const HYPER_PUMP_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuAE2BaYVvvr9EtMh-MVS_Yc_pI6DSuiEZeSTFhrEZKeKvoyVF16psZz0XdHZp-I7dFmuwp6eojHL7a1FXgyXVNbZMdAbvWyiKpgRoPWJI4qF7OVxB3KhRhS6qaevdhN0vCNG-fcusE_8MmV13AyPpwuPfw7Q8T3ghDwvwFCuE1VJ7lrhuGrG_mjC9N7Tf1nVpHKP9bJ5qL9YomgFwElJhysoCrLhx7-nn5ODHXwUCvcxsmuP6-vPg5S2dDfePjSbM7vVF4ObHFAWA";
const CYBER_CARDIO_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuCMQsuqpdKIlXjxw_UZlshuGA3gRpZPlDtea-SnXmijSHaeXRG22XA8HhkNW2btNaO5wa-We3ScfSoadlEjlN6MPGdfJbUSdPQ9g5w0F-mNjg1SDgjAKTa-Gr6Gyew-LuZW5Z3qvf12oxsmCZvP7B1k3yw3y31X6UtPmfODJ6U8vslgAZpswtzav9jnVpLA1HzyuKL_t7cqw4-D1Ov3Bn2mcFVrNQb5bojH0Kc8k610rvY_f-7VntkZ_2R8UmQ3BtlUOY_e7b4trg";
const GLITCH_CORE_IMG = "https://lh3.googleusercontent.com/aida-public/AB6AXuCwherRX2uBuD-76yU9jtJ0wZkCelvydqHgTkDsNAjL3aRnBTxa44xvfOxyWB8HtJFVDKFosa53Ro2XLxo_qOzJBOxbWckq9b6hrNfyUJDdvbDjBb2ZndxP709Ty_Z_lmm_Wqj7hAQKq6vN0DxShWiwna4Ea9nGaFha__KG002YzJw4zDgXxZNipOCBPWpKF6KOCzNPGJjhySdjyPi-s-UexdhQu_wywPCOUOWfMjCwG4uVJsmV2MHQMCbGfHbz8jsMOeiC8U1I6A";

export default function Library() {
  const router = useRouter();

  const handleCreateMix = () => {
    const workout = generateWorkout(45, 'HIIT');
    Alert.alert(
      "AI MIX GENERATED",
      `CORE_LOGIC: [${workout.title}]\nINTENSITY: [${workout.intensity}]\n\nSystem has compiled a new sequence based on your biometric feed.`,
      [
        { text: "DISCARD", style: "cancel" },
        { text: "INITIATE", onPress: () => router.push('/workout') }
      ]
    );
  };

  return (
    <View className="flex-1 bg-background-dark">
      {/* Laser Scroll Decoration */}
      <View className="absolute right-0 top-0 h-full w-[2px] bg-primary/20 z-10">
         <View className="h-1/3 w-full bg-primary shadow-[0_0_10px_#59f20d]" />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View className="p-6 pt-12 flex-row items-center justify-between border-b border-white/10 bg-background-dark/90 sticky top-0 z-40">
           <View className="flex-row items-center gap-2">
              <MaterialIcons name="menu" color="#59f20d" size={30} />
           </View>
           <Text className="text-3xl font-black italic tracking-tighter text-transparent bg-clip-text uppercase" style={{ color: 'white' }}>
              Library
           </Text>
           <Pressable className="h-10 w-10 rounded-full bg-white/10 items-center justify-center hover:bg-primary">
              <MaterialIcons name="tune" color="white" size={24} />
           </Pressable>
        </View>

        {/* Search */}
        <View className="px-6 pt-6 mb-6">
           <View className="relative">
              <TextInput
                 className="w-full bg-white/5 border-2 border-primary/30 rounded-full py-4 px-6 text-primary placeholder:text-primary/50 font-bold uppercase italic"
                 placeholder="SEARCH SESSIONS..."
                 placeholderTextColor="rgba(89, 242, 13, 0.5)"
              />
              <MaterialIcons name="search" color="#59f20d" size={24} style={{ position: 'absolute', right: 20, top: 14 }} />
           </View>
        </View>

        {/* Chips */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="px-6 pb-4 gap-3">
           <Chip label="#Strength" icon="fitness-center" active />
           <Chip label="#Endurance" icon="bolt" />
           <Chip label="#Core" icon="change-history" />
           <Chip label="#HIIT" icon="local-fire-department" />
        </ScrollView>

        {/* Content */}
        <View className="p-4 gap-8">
           {/* Featured Card */}
           <View className="relative rounded-xl overflow-hidden border-2 border-primary/50 shadow-2xl shadow-primary/20 h-[500px]">
              <ImageBackground source={{ uri: HYPER_PUMP_IMG }} className="flex-1" resizeMode="cover">
                 <LinearGradient colors={['transparent', 'rgba(0,0,0,0.8)', '#000']} style={{ position: 'absolute', inset: 0 }} />
                 <View className="absolute top-4 left-4">
                    <View className="bg-primary px-3 py-1 rounded-full">
                       <Text className="text-black text-xs font-black uppercase italic">Headliner</Text>
                    </View>
                 </View>
                 <View className="absolute bottom-0 left-0 w-full p-6">
                    <Text className="text-6xl font-black italic text-white leading-[0.85] tracking-tighter mb-4 shadow-neon">
                       HYPER{'\n'}PUMP
                    </Text>
                    <View className="flex-row items-center justify-between">
                       <View>
                          <Text className="text-primary text-xs font-bold tracking-[0.2em] uppercase">60 MIN | 180 BPM</Text>
                          <Text className="text-white/60 text-[10px] uppercase font-medium mt-1">Trainer: Vector-01</Text>
                       </View>
                       <Pressable className="bg-primary h-14 w-14 rounded-full items-center justify-center shadow-lg shadow-primary" onPress={() => router.push('/workout')}>
                          <MaterialIcons name="play-arrow" size={32} color="black" />
                       </Pressable>
                    </View>
                 </View>
              </ImageBackground>
           </View>

           {/* Cyber Cardio */}
           <View className="rounded-xl bg-white/5 border border-white/10 overflow-hidden">
              <View className="h-48 w-full relative">
                 <ImageBackground source={{ uri: CYBER_CARDIO_IMG }} className="flex-1" resizeMode="cover">
                    <LinearGradient colors={['rgba(168, 85, 247, 0.2)', 'rgba(89, 242, 13, 0.2)']} style={{ position: 'absolute', inset: 0, mixBlendMode: 'overlay' }} />
                 </ImageBackground>
                 <View className="absolute top-4 right-4">
                    <View className="h-10 w-10 rounded-full bg-black/50 border border-primary items-center justify-center backdrop-blur-md">
                       <MaterialIcons name="bolt" color="#59f20d" size={24} />
                    </View>
                 </View>
              </View>
              <View className="p-5 gap-3">
                 <View className="flex-row justify-between items-start">
                    <View>
                       <Text className="text-primary/70 text-[10px] font-bold tracking-widest uppercase mb-1">High BPM Circuit</Text>
                       <Text className="text-3xl font-black italic text-white leading-none uppercase">Cyber-Cardio</Text>
                    </View>
                    <View className="bg-white/10 px-3 py-1 rounded-full border border-white/20">
                       <Text className="text-white text-[10px] font-bold">45 MIN</Text>
                    </View>
                 </View>
                 <View className="flex-row items-center justify-between mt-2">
                    <View className="flex-row -space-x-2">
                       <View className="h-6 w-6 rounded-full bg-primary/30 border border-primary" />
                       <View className="h-6 w-6 rounded-full bg-primary/50 border border-primary" />
                       <View className="h-6 w-6 rounded-full bg-primary border border-primary" />
                    </View>
                    <Pressable className="flex-row items-center gap-2 bg-primary py-2 px-6 rounded-full" onPress={() => router.push('/workout')}>
                       <Text className="text-black font-black italic text-sm">START</Text>
                       <MaterialIcons name="bolt" size={14} color="black" />
                    </Pressable>
                 </View>
              </View>
           </View>

           {/* Glitch Core */}
           <View className="rounded-xl bg-white/5 border border-white/10 overflow-hidden">
               <View className="h-48 w-full relative">
                 <ImageBackground source={{ uri: GLITCH_CORE_IMG }} className="flex-1 grayscale contrast-150" resizeMode="cover" />
                 <View className="absolute inset-0 items-center justify-center">
                    <Text className="text-5xl font-black italic text-white uppercase tracking-tighter text-center shadow-lg">Glitch Core</Text>
                 </View>
              </View>
               <View className="p-5 bg-black/40 backdrop-blur-md flex-row items-end justify-between">
                  <View>
                     <Text className="text-white/60 text-[10px] font-bold uppercase mb-1">Stability & Power</Text>
                     <View className="flex-row gap-2">
                        <Text className="text-primary text-xs font-black">#CORE</Text>
                        <Text className="text-primary text-xs font-black">#STABILITY</Text>
                     </View>
                  </View>
                  <Pressable className="h-12 w-12 items-center justify-center bg-white/10 rounded-full border border-white/20">
                     <MaterialIcons name="add" color="white" size={24} />
                  </Pressable>
               </View>
           </View>
        </View>
      </ScrollView>

      {/* FAB */}
      <View className="absolute bottom-32 left-0 right-0 items-center z-50 pointer-events-box-none">
         <Pressable onPress={handleCreateMix} className="bg-primary px-8 py-4 rounded-full shadow-2xl shadow-primary border-2 border-black flex-row items-center gap-2 active:scale-95 transition-transform">
            <MaterialIcons name="add-circle" size={24} color="black" />
            <Text className="text-black font-black italic text-lg">CREATE MIX</Text>
         </Pressable>
      </View>
    </View>
  );
}

function Chip({ label, icon, active }: { label: string, icon: keyof typeof MaterialIcons.glyphMap, active?: boolean }) {
   const bgClass = active ? 'bg-primary border-primary' : 'bg-black border-white/20';
   const textClass = active ? 'text-black' : 'text-white';
   const iconColor = active ? 'black' : 'white';

   return (
      <Pressable className={`flex-row h-10 items-center justify-center gap-2 rounded-full px-5 border-2 ${bgClass} mr-3`}>
         <MaterialIcons name={icon} size={20} color={iconColor} />
         <Text className={`${textClass} text-sm font-black italic uppercase`}>{label}</Text>
      </Pressable>
   );
}
