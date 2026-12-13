import { useEffect, useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CheckCircle2, MessageCircle, Smartphone } from 'lucide-react-native';
import { C } from '../constants/theme';
import { Frame, Heading, S, SectionTitle } from '../components/ui';

const courses = [
  { title: 'Smartphone Basics', desc: 'Beginner · 20 min', Icon: Smartphone },
  { title: 'WhatsApp', desc: 'Beginner · 15 min', Icon: MessageCircle },
  { title: 'Safe UPI Payments', desc: 'Beginner · 18 min', Icon: CheckCircle2 },
];

export default function MyLearningScreen() {
  const [enrolled, setEnrolled] = useState<string[]>(['Smartphone Basics']);

  useEffect(() => {
    let mounted = true;
    AsyncStorage.getItem('saarthi.learning.enrolled').then(value => {
      if (!mounted || !value) return;
      try {
        const saved = JSON.parse(value);
        if (Array.isArray(saved)) setEnrolled(saved.filter(item => typeof item === 'string'));
      } catch {
        // Keep the default in-progress course if saved data is invalid.
      }
    }).catch(() => {});
    return () => { mounted = false; };
  }, []);

  const myCourses = courses.filter(course => enrolled.includes(course.title));

  return <Frame label="learn">
    <Heading kicker="YOUR COURSES" title="My Learning" subtitle="Pick up where you left off." />
    <SectionTitle title={`Enrolled courses (${myCourses.length})`} />
    {myCourses.length ? <View style={{ gap: 11 }}>
      {myCourses.map(({ title, desc, Icon }) => <View key={title} style={S.card}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: C.paleTeal, alignItems: 'center', justifyContent: 'center' }}><Icon size={17} color={C.blue} /></View>
          <View><Text style={{ fontWeight: '800', fontSize: 13, color: C.text }}>{title}</Text><Text style={S.small}>{desc}</Text></View>
        </View>
        {title === 'Smartphone Basics' && <>
          <Text style={[S.small, { marginTop: 10 }]}>2 of 5 lessons complete</Text>
          <View style={{ height: 5, backgroundColor: '#D4E6E1', borderRadius: 6, marginTop: 7 }}><View style={{ height: 5, width: '40%', backgroundColor: C.green, borderRadius: 6 }} /></View>
        </>}
        <Pressable onPress={() => Alert.alert(title, `Continue your ${title} course.`)} style={[S.pill, { backgroundColor: C.paleTeal, marginTop: 9 }]}><Text style={{ color: C.blue, fontWeight: '800', fontSize: 12 }}>Continue Learning</Text></Pressable>
      </View>)}
    </View> : <View style={[S.card, { alignItems: 'center', paddingVertical: 24 }]}>
      <Text style={S.h2}>No courses yet</Text>
      <Text style={[S.body, { textAlign: 'center', marginTop: 6 }]}>Choose a course from Learn and it will appear here.</Text>
    </View>}
  </Frame>;
}
