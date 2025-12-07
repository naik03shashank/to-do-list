import React, { useEffect, useCallback } from 'react';
import { View, Text, FlatList, Button, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { setTasks, removeTask } from '../store/tasksSlice';
import { getTasks, deleteTaskApi } from '../services/tasks';
import { logout } from '../store/authSlice';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

const HomeScreen = () => {
    const tasks = useSelector((state: RootState) => state.tasks.tasks);
    const dispatch = useDispatch();
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [filterPriority, setFilterPriority] = React.useState<string | null>(null);

    const fetchTasks = async () => {
        try {
            const filters: any = {};
            if (filterPriority) filters.priority = filterPriority;
            const data = await getTasks(filters);
            dispatch(setTasks(data));
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [filterPriority]);

    useFocusEffect(
        useCallback(() => {
            fetchTasks();
        }, [])
    );

    const handleDelete = async (id: string) => {
        try {
            await deleteTaskApi(id);
            dispatch(removeTask(id));
        } catch (error) {
            Alert.alert('Error', 'Could not delete task');
        }
    };

    const handleLogout = () => {
        dispatch(logout());
    };

    const renderItem = ({ item }: { item: any }) => (
        <View style={styles.taskCard}>
            <View style={styles.cardHeader}>
                <Text style={styles.taskTitle}>{item.title}</Text>
                <Text style={[styles.priorityBadge,
                item.priority === 'HIGH' ? styles.bgRed :
                    item.priority === 'MEDIUM' ? styles.bgYellow : styles.bgGreen
                ]}>{item.priority}</Text>
            </View>
            <Text style={styles.description}>{item.description}</Text>
            {item.deadline && <Text style={styles.deadline}>Deadline: {new Date(item.deadline).toLocaleDateString()}</Text>}
            <Text style={styles.status}>Status: {item.status}</Text>
            <Button title="Delete" onPress={() => handleDelete(item._id)} color="#ff4444" />
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Tasks</Text>
                <Button title="Logout" onPress={handleLogout} />
            </View>
            <View style={styles.filterContainer}>
                <Text style={styles.filterLabel}>Filter:</Text>
                {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((p) => (
                    <TouchableOpacity
                        key={p}
                        style={[
                            styles.filterChip,
                            filterPriority === (p === 'ALL' ? null : p) ? styles.activeChip : null
                        ]}
                        onPress={() => setFilterPriority(p === 'ALL' ? null : p)}
                    >
                        <Text style={[
                            styles.chipText,
                            filterPriority === (p === 'ALL' ? null : p) ? styles.activeChipText : null
                        ]}>{p}</Text>
                    </TouchableOpacity>
                ))}
            </View>
            <FlatList
                data={tasks}
                keyExtractor={(item) => item._id}
                renderItem={renderItem}
                ListEmptyComponent={<Text>No tasks found.</Text>}
            />
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('AddTask')}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, alignItems: 'center' },
    headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#333' },
    taskCard: { padding: 15, backgroundColor: 'white', marginBottom: 15, borderRadius: 10, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
    taskTitle: { fontSize: 18, fontWeight: 'bold', flex: 1 },
    description: { color: '#666', marginBottom: 5 },
    status: { fontStyle: 'italic', marginBottom: 10, color: '#888' },
    deadline: { color: '#d9534f', marginBottom: 5, fontWeight: '500' },
    priorityBadge: { fontSize: 12, paddingHorizontal: 8, paddingVertical: 2, borderRadius: 12, overflow: 'hidden', color: 'white', fontWeight: 'bold' },
    bgRed: { backgroundColor: '#ff4444' },
    bgYellow: { backgroundColor: '#ffbb33' },
    bgGreen: { backgroundColor: '#00C851' },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 20,
        backgroundColor: '#007bff',
        width: 60,
        height: 60,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 4
    },
    fabText: { color: 'white', fontSize: 32, marginTop: -2 },
    filterContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
    filterLabel: { marginRight: 10, fontWeight: 'bold' },
    filterChip: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 15, backgroundColor: '#eee', marginRight: 5 },
    activeChip: { backgroundColor: '#007bff' },
    chipText: { fontSize: 12, color: '#333' },
    activeChipText: { color: 'white', fontWeight: 'bold' },
});

export default HomeScreen;
