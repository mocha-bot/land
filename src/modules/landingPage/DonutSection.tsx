import { Box, Flex, SimpleGrid, Text } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import NextLink from 'next/link';

import {
  AnimateOnView,
  StaggerContainer,
  staggerItem,
} from '@/components/AnimateOnView/AnimateOnView';
import Button from '@/uikit/Button';

import { SectionHeading } from './SectionHeading';

const USE_CASES = [
  {
    title: 'Speed Dating',
    description: 'Rotate members through timed 1-on-1 chats.',
  },
  {
    title: 'Mentorship Circles',
    description: 'Match newcomers with experienced members.',
  },
  {
    title: 'Gaming Brackets',
    description: 'Auto-bracket players into match pairs for tournaments.',
  },
  {
    title: 'Community Icebreakers',
    description: 'Randomly pair members for warm-up chats.',
  },
];

export function DonutSection() {
  return (
    <Flex w='full' py={{ base: 10, md: 24 }} flexDirection='column' gap={12}>
      <AnimateOnView>
        <SectionHeading
          title='Community matchmaking with Donut'
          description={
            <>
              Automatically pair your members for 1-on-1 or small-group
              interactions. Events, mentorship, icebreakers. Donut handles the
              pairing.{' '}
              <Text as='span' color='whiteAlpha.600'>
                It runs on the same cross-server infrastructure as Rooms, so
                members from every connected server join one matchmaking pool.
              </Text>
            </>
          }
          action={
            <Button
              as={NextLink}
              href='/donut'
              variant='glass'
              py={5}
              px={6}>
              Learn about Donut
            </Button>
          }
        />
      </AnimateOnView>

      <StaggerContainer>
        <SimpleGrid columns={[1, 2, 4]} gap={4} w='full'>
          {USE_CASES.map((uc) => (
            <motion.div
              key={uc.title}
              variants={staggerItem}
              style={{ height: '100%' }}>
              <Box
                display='flex'
                flexDirection='column'
                gap={4}
                p={6}
                borderRadius='xl'
                backgroundColor='rgba(0, 0, 0, 0.3)'
                border='1px solid rgba(255, 255, 255, 0.08)'
                h='full'
                _hover={{
                  borderColor: 'rgba(255, 255, 255, 0.16)',
                  backgroundColor: 'rgba(0, 0, 0, 0.45)',
                }}
                transition='all 0.2s'>
                <Text
                  as='h3'
                  fontSize='lg'
                  fontWeight='semibold'
                  color='white'
                  letterSpacing='-0.01em'>
                  {uc.title}
                </Text>
                <Text
                  color='whiteAlpha.800'
                  fontSize='sm'
                  lineHeight={1.6}
                  flex={1}>
                  {uc.description}
                </Text>
              </Box>
            </motion.div>
          ))}
        </SimpleGrid>
      </StaggerContainer>
    </Flex>
  );
}
