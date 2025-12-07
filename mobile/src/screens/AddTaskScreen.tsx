import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { addTask } from '../store/tasksSlice';
import { createTask } from '../services/tasks';
import { useNavigation } from '@react-navigation/native';

const AddTaskScreen = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('MEDIUM');
    const [deadline, setDeadline] = useState('');
    const dispatch = useDispatch();
    const navigation = useNavigation();

    const handleAddTask = async () => {
        if (!title) {
            Alert.alert('Validation', 'Title is required');
            return;
        }
        try {
            const newTask = await createTask({
                title,
                description,
                priority,
                deadline: deadline ? new Date(deadline) : undefined
            });
            dispatch(addTask(newTask));
            navigation.goBack();
        } catch (error) {
            Alert.alert('Error', 'Could not create task');
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Title</Text>
            <TextInput
                style={styles.input}
                value={title}
                onChangeText={setTitle}
                placeholder="Enter task title"
            />
            <Text style={styles.label}>Description</Text>
            <TextInput
                style={styles.input}
                value={description}
                onChangeText={setDescription}
                multiline
                placeholder="Enter task description"
            />

            <Text style={styles.label}>Priority</Text>
            <View style={styles.priorityContainer}>
                {['LOW', 'MEDIUM', 'HIGH'].map((p) => (
                    <TouchableOpacity
                        key={p}
                        style={[styles.priorityButton, priority === p && styles.priorityActive]}
                        onPress={() => setPriority(p)}
                    >
                        <Text style={[styles.priorityText, priority === p && styles.priorityTextActive]}>{p}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.label}>Deadline (YYYY-MM-DD)</Text>
            <TextInput
                style={styles.input}
                value={deadline}
                onChangeText={setDeadline}
                placeholder="2024-12-31"
            />

            <View style={styles.submitBtn}>
                <Button title="Add Task" onPress={handleAddTask} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#fff' },
    label: { fontSize: 16, marginBottom: 5, fontWeight: '600' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5 },
    priorityContainer: { flexDirection: 'row', marginBottom: 15 },
    priorityButton: {
        flex: 1,
        padding: 10,
        borderWidth: 1,
        borderColor: '#ddd',
        alignItems: 'center',
        marginRight: 5,
        borderRadius: 5
    },
    priorityActive: { backgroundColor: '#007bff', borderColor: '#007bff' },
    priorityText: { color: '#333' },
    priorityTextActive: { color: '#fff', fontWeight: 'bold' },
    submitBtn: { marginTop: 10 }
});

export default AddTaskScreen;
