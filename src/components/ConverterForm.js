import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const ConverterForm = () => {
    const [inputValue, setInputValue] = useState('');
    const [conversionType, setConversionType] = useState('m_to_ft');
    const [result, setResult] = useState('');

    const convert = (value, type) => {
        if (!value) return '';
        const num = parseFloat(value);
        if (isNaN(num)) return 'Invalid Input';

        switch (type) {
            case 'm_to_ft':
                return (num * 3.28084).toFixed(2) + ' ft';
            case 'ft_to_m':
                return (num * 0.3048).toFixed(2) + ' m';
            case 'c_to_f':
                return ((num * 9 / 5) + 32).toFixed(2) + ' °F';
            case 'f_to_c':
                return ((num - 32) * 5 / 9).toFixed(2) + ' °C';
            default:
                return '';
        }
    };

    useEffect(() => {
        setResult(convert(inputValue, conversionType));
    }, [inputValue, conversionType]);

    const handleInputChange = (text) => {
        // Validate input: allow only numbers and one decimal point
        if (/^\d*\.?\d*$/.test(text)) {
            setInputValue(text);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Enter Value</Text>
            <TextInput
                style={styles.input}
                keyboardType="numeric"
                value={inputValue}
                onChangeText={handleInputChange}
                placeholder="0.00"
                placeholderTextColor="#aaa"
            />

            <Text style={styles.label}>Conversion Type</Text>
            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={conversionType}
                    onValueChange={(itemValue) => setConversionType(itemValue)}
                    style={styles.picker}
                    dropdownIconColor="#333"
                >
                    <Picker.Item label="Meters → Feet" value="m_to_ft" />
                    <Picker.Item label="Feet → Meters" value="ft_to_m" />
                    <Picker.Item label="Celsius → Fahrenheit" value="c_to_f" />
                    <Picker.Item label="Fahrenheit → Celsius" value="f_to_c" />
                </Picker>
            </View>

            <View style={styles.resultContainer}>
                <Text style={styles.resultLabel}>Result</Text>
                <Text style={styles.resultText}>{result || '---'}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 5,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#555',
        marginBottom: 8,
        marginTop: 16,
    },
    input: {
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        padding: 16,
        fontSize: 18,
        borderWidth: 1,
        borderColor: '#eee',
        color: '#333',
    },
    pickerContainer: {
        backgroundColor: '#f9f9f9',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#eee',
        overflow: 'hidden',
        justifyContent: 'center', // Center the picker content vertically
    },
    picker: {
        height: 55,
        width: '100%',
    },
    resultContainer: {
        marginTop: 30,
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#eef2ff',
        borderRadius: 16,
    },
    resultLabel: {
        fontSize: 14,
        color: '#6366f1',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 5,
    },
    resultText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
    },
});

export default ConverterForm;
