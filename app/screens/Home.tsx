import React, {useEffect, useState} from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import {Checkbox, TextInput} from "react-native-paper";
import { Task } from "../services/Firebase";
import { getTasks, addTask, updateTask, deleteTask } from '../services/taskService';


export default function Home() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    //const { user } = useAuth();

    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        const userTasks = await getTasks();
        setTasks(userTasks);
    };

    const handleAddTask = async () => {
        if (newTaskTitle.trim()) {
            const newTask: Omit<Task, 'id'> = {
                title: newTaskTitle,
                description: '',
                completed: false,
                createdAt: new Date()
            };
            await addTask(newTask);
            setNewTaskTitle('');
            loadTasks();
        }
    };

    const handleToggleComplete = async (task: Task) => {
        await updateTask(task.id!, { completed: !task.completed });
        loadTasks();
    };

    const handleDeleteTask = async (taskId: string) => {
        await deleteTask(taskId);
        loadTasks();
    };

    return (
        <View>
            <Text>Tasks</Text>
            <TextInput
                value={newTaskTitle}
                onChangeText={setNewTaskTitle}
                placeholder="New task title"
            />
            <Button title={"Add Task"} onPress={handleAddTask} />
                {tasks.map((task) => (
                    <View key={task.id} style={styles.row}>
                        <Checkbox
                            status={task.completed ? 'checked' : 'unchecked'}
                            onPress={() => handleToggleComplete(task)}
                        />
                        <Text style={styles.text}>{task.title}</Text>
                        <Button title={"Delete"} onPress={() => handleDeleteTask(task.id!)} />
                    </View>
                ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        //justifyContent: 'center',
    },
    row: {
        padding: 10,
        flexDirection: 'row',
    },
    textinput: {
        width: 150,
        height: 50,
        alignSelf: "center",
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
    camera: {
        flex: 1,
    },
    buttonContainer: {
        position: 'absolute',
        justifyContent: 'center',
        bottom: 64,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        width: '100%',
        paddingHorizontal: 64,
    },
    button: {
        flex: 1,
        alignItems: 'center',
    },
    text: {
        textAlign: "center",
        position: 'relative',
        padding: 5,
        fontSize: 20,
        fontWeight: 'bold',
        backgroundColor: 'black',
        color: "white",
    },

}
);
