import { Loader } from "@/components/Loader";
import Post from "@/components/Post";
import { COLORS } from "@/constants/theme";
import { api } from "@/convex/_generated/api";
import { useAuth } from "@clerk/clerk-expo";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { useState } from "react";
import { FlatList, RefreshControl, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../../styles/feed";

export default function Index() {
  const { signOut } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  const posts  = useQuery(api.posts.getFeedPosts);

  if(posts === undefined) return <Loader/>
  if(posts.length === 0) return <NoPostsFound/>

  const onRefresh = () =>{}
  return (
    <View style={styles.container}>
      {/* header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Social Media App</Text>
        <TouchableOpacity onPress={() =>signOut()}>
          <Ionicons name="log-out-outline" size={24} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <FlatList 
      data={posts}
      renderItem={({item}) => <Post post={item}/>}
      keyExtractor={(item)=> item._id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle = {{paddingBottom:60}}
      refreshControl={
        <RefreshControl 
          refreshing = {refreshing}
          onRefresh={onRefresh}
          tintColor={COLORS.primary}
        />
      }
      />
    </View>
  );
}


const NoPostsFound = () =>(
  <View style={{
    flex:1,
    backgroundColor:COLORS.background,
    justifyContent:"center",
    alignItems:"center",
  }}>
    <Text style={{fontSize:20, color:COLORS.primary}}>No Post yet.</Text>
  </View>
);