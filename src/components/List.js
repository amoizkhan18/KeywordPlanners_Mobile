import React from "react";
import { useRoute } from '@react-navigation/native';
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";

import styles from "../styles/QuizList.style";
import { COLORS } from "../constants";
import useFetch from "../hook/useFetch";
import QuizListCard from "./common/QuizListCard";

const List = () => {
    const router = useRoute();
    const { data, isLoading, error } = useFetch("search", {
        query: "React Native developer",
        page: '1',
        num_pages: "1",
    });

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Live Quiz</Text>
                <TouchableOpacity>
                    <Text style={styles.headerBtn}>Show all</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.cardsContainer}>
                {isLoading ? (
                    <ActivityIndicator size='large' color={COLORS.primary} />
                ) : error ? (
                    <Text>Something went wrong</Text>
                ) : (
                    data?.map((quiz) => (
                        <QuizListCard
                            quiz={quiz}
                            key={`quiz-${quiz.id}`}
                            handleNavigate={() => router.push(`/quiz-details/${quiz.id}`)}
                        />
                    ))
                )}
            </View>
        </View>
    );
};

export default List;
