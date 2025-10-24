import React, { useState } from 'react';
import {
    Button,
    Container,
    Title,
    Group,
    LoadingOverlay
} from '@mantine/core';
import ApiDataDisplay from '../data-display/DataDisplay.jsx';
import ErrorDisplay from '../error/ErrorDisplay.jsx';
import {apiRequest} from "../../api/apiRequest.js";

export default function ApiComponent () {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const fetchData = async () => {
        setLoading(true);
        setError(null);
        setData(null);

        try {
            const result = await apiRequest('https://catfact.ninja/facts');
            setData(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const clearData = () => {
        setData(null);
        setError(null);
    };

    return (
        <Container size="sm" py="xl">
            <Title order={2} ta="center" mb="lg">
                 Данные по API
            </Title>

            <Group justify="center" mb="xl">
                <Button
                    onClick={fetchData}
                    loading={loading}
                    loaderProps={{ type: 'dots' }}
                    size="md"
                >
                    Получить
                </Button>

                <Button
                    onClick={clearData}
                    variant="outline"
                    size="md"
                >
                    Очистить
                </Button>
            </Group>

            {data && <ApiDataDisplay data={data} />}

            {error && <ErrorDisplay error={error} />}

            <LoadingOverlay visible={loading} overlayProps={{ blur: 2 }} />
        </Container>
    );
};
