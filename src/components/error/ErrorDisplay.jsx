import React from 'react';
import { Text, Alert } from '@mantine/core';
import { IconAlertCircle } from '@tabler/icons-react';

export default function ErrorDisplay({ error }) {
    return (
        <Alert
            variant="light"
            color="red"
            title="Ошибка"
            icon={<IconAlertCircle />}
            mb="md"
        >
            <Text size="sm" mb="sm">
                {error}
            </Text>
        </Alert>
    );
};
