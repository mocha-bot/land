import { Box, Flex, Icon, SimpleGrid, Text } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { FiInfo } from 'react-icons/fi';

import {
  AnimateOnView,
  StaggerContainer,
  staggerItem,
} from '@/components/AnimateOnView/AnimateOnView';

import { SectionHeading } from './SectionHeading';

type StepProps = {
  step: number;
  title: string;
  description: string;
  command: string;
  commandLabel: string;
  tip?: string;
};

function Step({
  step,
  title,
  description,
  command,
  commandLabel,
  tip,
}: StepProps) {
  return (
    <Flex
      flexDirection='column'
      gap={4}
      p={8}
      borderRadius='xl'
      backgroundColor='rgba(0, 0, 0, 0.4)'
      border='1px solid rgba(255, 255, 255, 0.08)'
      position='relative'
      overflow='hidden'
      h='full'>
      <Box
        w={8}
        h={8}
        borderRadius='full'
        backgroundColor='rgba(255, 255, 255, 0.1)'
        border='1px solid rgba(255, 255, 255, 0.2)'
        display='flex'
        alignItems='center'
        justifyContent='center'
        flexShrink={0}>
        <Text color='white' fontSize='sm' fontWeight='bold'>
          {step}
        </Text>
      </Box>

      <Text
        as='h3'
        color='white'
        fontSize='xl'
        fontWeight='semibold'
        lineHeight={1.3}
        letterSpacing='-0.01em'>
        {title}
      </Text>

      <Text color='whiteAlpha.800' fontSize='sm' lineHeight={1.65} flex={1}>
        {description}
      </Text>

      <Flex flexDirection='column' gap={1}>
        <Text textStyle='label' color='whiteAlpha.700'>
          {commandLabel}
        </Text>
        <Box
          as='code'
          display='inline-block'
          px={3}
          py={2}
          borderRadius='md'
          backgroundColor='rgba(255, 255, 255, 0.06)'
          border='1px solid rgba(255, 255, 255, 0.08)'
          color='yellow.100'
          fontFamily='mono'
          fontSize='xs'
          w='full'
          overflowWrap='anywhere'>
          {command}
        </Box>
      </Flex>

      {tip && (
        <Flex
          gap={2}
          p={3}
          borderRadius='md'
          backgroundColor='rgba(255, 255, 255, 0.03)'
          border='1px solid rgba(255, 255, 255, 0.06)'
          alignItems='flex-start'>
          <Icon
            as={FiInfo}
            color='yellow.300'
            boxSize={3.5}
            mt='2px'
            flexShrink={0}
          />
          <Text color='whiteAlpha.700' fontSize='xs' lineHeight={1.6}>
            {tip}
          </Text>
        </Flex>
      )}
    </Flex>
  );
}

const steps: StepProps[] = [
  {
    step: 1,
    title: 'Invite Mocha to your server',
    description:
      'Add the Mocha bot to your Discord server from the dashboard. You only need to do this once per server. Mocha is now ready to manage rooms in any channel you choose.',
    commandLabel: 'In Discord',
    command: '/room create',
    tip: 'The creator of a room becomes its owner and can manage settings, members, and permissions.',
  },
  {
    step: 2,
    title: 'Discover rooms to join',
    description:
      'Browse public rooms on mocha-bot.xyz/search. Each room page shows its name, description, rating, and how many servers have already joined. When you find one you like, click "Join Room" to get the room ID.',
    commandLabel: 'Room page',
    command: 'mocha-bot.xyz/room/<slug>',
    tip: 'The room ID looks like ROOM-xxxxxxxxx. Copy it directly from the Join Room modal. You will need it in the next step.',
  },
  {
    step: 3,
    title: 'Link a channel to the room',
    description:
      'Go to your Discord server, pick the channel you want to bridge, and run the join command with the room ID you copied. Mocha links that channel to the room instantly, no approval needed.',
    commandLabel: 'Your channel',
    command: '/room join <room_id>',
    tip: 'Each channel joins independently. One server can connect different channels to different rooms at the same time.',
  },
  {
    step: 4,
    title: 'Chat across every server',
    description:
      'Once joined, messages sent in that channel appear in every other server connected to the same room in real time. No bots to ping, no relay delays. Just type and your words reach the whole room.',
    commandLabel: 'Then type',
    command: '# messages sync in real time',
    tip: 'Room owners can restrict @mentions and set message filters to keep the cross-server chat clean.',
  },
];

export function HowItWorks() {
  return (
    <Flex
      w='full'
      flexDirection='column'
      gap={10}
      py={{ base: 10, md: 24 }}
      color='white'>
      <AnimateOnView>
        <SectionHeading
          title='From zero to cross-server chat in four steps'
          description='Mocha works at the channel level: one channel joins one room. Any server, any channel, any room.'
        />
      </AnimateOnView>
      <StaggerContainer>
        <SimpleGrid columns={[1, null, 2, null, 4]} gap={6}>
          {steps.map((s) => (
            <motion.div key={s.step} variants={staggerItem}>
              <Step {...s} />
            </motion.div>
          ))}
        </SimpleGrid>
      </StaggerContainer>
    </Flex>
  );
}
