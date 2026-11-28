import { Box, Flex, HStack, Icon, SimpleGrid, Text } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { FiBellOff, FiCheck, FiLink, FiLock } from 'react-icons/fi';

import {
  AnimateOnView,
  StaggerContainer,
  staggerItem,
} from '@/components/AnimateOnView/AnimateOnView';

import { SectionHeading } from './SectionHeading';

// Same server identities as the hero chat card, so the page tells one story.
const SERVERS = {
  pixelArt: {
    name: 'Pixel Art',
    initials: 'PA',
    color: 'linear-gradient(135deg, #a0c4ff, #4a80c4)',
  },
  gameJam: {
    name: 'Game Jam',
    initials: 'GJ',
    color: 'linear-gradient(135deg, #b5ead7, #3a7a5a)',
  },
  indieDevs: {
    name: 'Indie Devs',
    initials: 'ID',
    color: 'linear-gradient(135deg, #ffd6a5, #b87840)',
  },
};

type Server = (typeof SERVERS)[keyof typeof SERVERS];

function ServerAvatar({ server, size = 7 }: { server: Server; size?: number }) {
  return (
    <Flex
      w={size}
      h={size}
      borderRadius='full'
      bg={server.color}
      alignItems='center'
      justifyContent='center'
      flexShrink={0}
      boxShadow='0 0 0 2px rgba(6, 8, 18, 0.9)'>
      <Text fontSize='9px' fontWeight='bold' color='white'>
        {server.initials}
      </Text>
    </Flex>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <Box
      w='28px'
      h='16px'
      borderRadius='full'
      bg={on ? 'yellow.300' : 'whiteAlpha.300'}
      position='relative'
      flexShrink={0}>
      <Box
        position='absolute'
        top='2px'
        left={on ? '14px' : '2px'}
        w='12px'
        h='12px'
        borderRadius='full'
        bg={on ? 'gray.900' : 'white'}
      />
    </Box>
  );
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <Flex
      aria-hidden
      h='232px'
      w='full'
      p={5}
      flexDirection='column'
      justifyContent='center'
      gap={3}
      borderRadius='xl'
      border='1px solid rgba(255, 255, 255, 0.1)'
      bg='linear-gradient(160deg, rgba(30, 58, 110, 0.35) 0%, rgba(6, 8, 18, 0.6) 70%)'
      backdropFilter='blur(12px)'
      boxShadow='inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 12px 32px -12px rgba(0, 0, 0, 0.6)'
      overflow='hidden'>
      {children}
    </Flex>
  );
}

function RoomSettingsVisual() {
  const rows = [
    { label: 'Private room', on: true, icon: FiLock },
    { label: 'Welcome message', on: true },
    { label: 'Allow @mentions', on: false },
  ];

  return (
    <Panel>
      <HStack spacing={2} color='whiteAlpha.900'>
        <Icon as={FiLink} boxSize={3.5} color='yellow.300' />
        <Text fontSize='sm' fontWeight='semibold'>
          late-night-coffee
        </Text>
      </HStack>
      <Flex
        flexDirection='column'
        borderRadius='lg'
        bg='rgba(0, 0, 0, 0.35)'
        border='1px solid rgba(255, 255, 255, 0.06)'>
        {rows.map((row, i) => (
          <Flex
            key={row.label}
            px={3}
            py={2.5}
            alignItems='center'
            justifyContent='space-between'
            borderTop={i === 0 ? 'none' : '1px solid rgba(255, 255, 255, 0.06)'}>
            <Text fontSize='xs' color='whiteAlpha.800'>
              {row.label}
            </Text>
            <Toggle on={row.on} />
          </Flex>
        ))}
      </Flex>
      <HStack spacing={2}>
        <HStack spacing={-1.5}>
          <ServerAvatar server={SERVERS.pixelArt} size={6} />
          <ServerAvatar server={SERVERS.gameJam} size={6} />
          <ServerAvatar server={SERVERS.indieDevs} size={6} />
        </HStack>
        <Text fontSize='xs' color='whiteAlpha.700'>
          3 servers connected
        </Text>
      </HStack>
    </Panel>
  );
}

function RelayVisual() {
  const targets = [SERVERS.gameJam, SERVERS.indieDevs];

  return (
    <Panel>
      <Flex
        gap={2.5}
        p={3}
        borderRadius='lg'
        bg='rgba(0, 0, 0, 0.35)'
        border='1px solid rgba(255, 255, 255, 0.06)'>
        <ServerAvatar server={SERVERS.pixelArt} />
        <Box minW={0}>
          <Text fontSize='xs' color='whiteAlpha.900' fontWeight='semibold'>
            amir{' '}
            <Text as='span' color='whiteAlpha.600' fontWeight='normal'>
              in Pixel Art
            </Text>
          </Text>
          <Text fontSize='sm' color='white' mt={0.5}>
            game night at 9? 🎮
          </Text>
        </Box>
      </Flex>
      <Flex flexDirection='column' gap={2} pl={4} position='relative'>
        <Box
          position='absolute'
          left='4px'
          top='-8px'
          bottom='14px'
          w='1px'
          bg='linear-gradient(to bottom, rgba(250, 240, 137, 0.6), rgba(250, 240, 137, 0.1))'
        />
        {targets.map((server) => (
          <Flex
            key={server.name}
            alignItems='center'
            gap={2.5}
            px={3}
            py={2}
            borderRadius='lg'
            bg='rgba(255, 255, 255, 0.04)'
            border='1px solid rgba(255, 255, 255, 0.06)'>
            <ServerAvatar server={server} size={6} />
            <Text fontSize='xs' color='whiteAlpha.800' flex={1}>
              {server.name}
            </Text>
            <HStack spacing={1} color='green.300'>
              <Icon as={FiCheck} boxSize={3.5} />
              <Text fontSize='xs'>Delivered</Text>
            </HStack>
          </Flex>
        ))}
      </Flex>
    </Panel>
  );
}

function MentionGuardVisual() {
  return (
    <Panel>
      <Flex
        gap={2.5}
        p={3}
        borderRadius='lg'
        bg='rgba(0, 0, 0, 0.35)'
        border='1px solid rgba(255, 255, 255, 0.06)'>
        <ServerAvatar server={SERVERS.gameJam} />
        <Box minW={0}>
          <Text fontSize='xs' color='whiteAlpha.900' fontWeight='semibold'>
            leo{' '}
            <Text as='span' color='whiteAlpha.600' fontWeight='normal'>
              in Game Jam
            </Text>
          </Text>
          <Text fontSize='sm' color='white' mt={0.5}>
            <Text
              as='span'
              px={1}
              borderRadius='sm'
              color='whiteAlpha.600'
              bg='whiteAlpha.100'
              textDecoration='line-through'>
              @everyone
            </Text>{' '}
            who&apos;s up for the jam?
          </Text>
        </Box>
      </Flex>
      <HStack
        alignSelf='flex-start'
        spacing={2}
        px={3}
        py={1.5}
        borderRadius='full'
        bg='rgba(250, 240, 137, 0.1)'
        border='1px solid rgba(250, 240, 137, 0.25)'
        color='yellow.200'>
        <Icon as={FiBellOff} boxSize={3.5} />
        <Text fontSize='xs' fontWeight='medium'>
          Mention removed, nobody pinged
        </Text>
      </HStack>
    </Panel>
  );
}

const features = [
  {
    title: 'Room Management',
    description:
      'Organize and customize your rooms effortlessly for a smoother, more structured experience.',
    visual: <RoomSettingsVisual />,
  },
  {
    title: 'Multiple Server Chat',
    description:
      'Seamlessly connect across servers, fostering fluid conversations in different spaces.',
    visual: <RelayVisual />,
  },
  {
    title: 'Prohibit All Member Mentions',
    description:
      'Silence the noise by restricting @mentions to avoid overwhelming alerts.',
    visual: <MentionGuardVisual />,
  },
];

function Features() {
  return (
    <Flex
      w='full'
      py={{ base: 10, md: 24 }}
      flexDirection='column'
      gap={10}
      id='features'
      scrollMarginTop='80px'>
      <AnimateOnView>
        <SectionHeading title='Everything your rooms need' />
      </AnimateOnView>
      <StaggerContainer>
        <SimpleGrid columns={{ base: 1, md: 3 }} gap={6}>
          {features.map((feature) => (
            <motion.div key={feature.title} variants={staggerItem}>
              <Flex flexDirection='column' gap={5} color='white'>
                {feature.visual}
                <Box>
                  <Text
                    as='h3'
                    fontWeight='semibold'
                    fontSize='xl'
                    letterSpacing='-0.01em'>
                    {feature.title}
                  </Text>
                  <Text
                    mt={2}
                    fontSize='md'
                    lineHeight={1.6}
                    color='whiteAlpha.800'>
                    {feature.description}
                  </Text>
                </Box>
              </Flex>
            </motion.div>
          ))}
        </SimpleGrid>
      </StaggerContainer>
    </Flex>
  );
}

export { Features };
