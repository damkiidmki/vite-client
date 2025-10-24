import React from 'react';
import { Paper, Title, Text, Stack, Box } from '@mantine/core';

export default function ApiDataDisplay({ data }) {
    return (
        <Paper
            shadow="sm"
            p="lg"
            withBorder
            bg="green.0"
            mb="md"
        >
            <Title order={3} c="green.8" mb="md">
                Полученные данные:
            </Title>

            <Stack gap="md">
                {data.data && data.data.slice(0, 5).map((fact) => (
                    <Paper
                        key={crypto.randomUUID()}
                        p="md"
                        bg="white"
                        withBorder
                        shadow="xs"
                    >
                        <Text c="green.8" size="sm">
                            {fact.fact}
                        </Text>
                    </Paper>
                ))}
            </Stack>

            {data.data && data.data.length > 5 && (
                <Box mt="sm">
                    <Text size="sm" c="dimmed">
                        и ещё...
                    </Text>
                </Box>
            )}
        </Paper>
    );
};
