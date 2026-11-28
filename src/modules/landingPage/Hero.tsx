import {
  Box,
  Flex,
  HStack,
  Icon,
  IconButton,
  Link,
  Text,
  VStack,
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import getConfig from 'next/config';
import dynamic from 'next/dynamic';
import { SiDiscord, SiGithub, SiProducthunt } from 'react-icons/si';

import { AnimateOnView } from '@/components/AnimateOnView/AnimateOnView';
import Button from '@/uikit/Button';

const HeroVisual = dynamic(() => import('./HeroVisual'), { ssr: false });

const { publicRuntimeConfig } = getConfig();

const socials = [
  {
    name: 'discord',
    icon: SiDiscord,
    href: publicRuntimeConfig.discordServerUrl,
  },
  {
    name: 'github',
    icon: SiGithub,
    href: publicRuntimeConfig.githubUrl,
  },
  {
    name: 'product hunt',
    icon: SiProducthunt,
    href: publicRuntimeConfig.productHuntUrl,
  },
];

export function Hero() {
  return (
    <Flex
      w='full'
      minH={{ base: 'auto', lg: '100vh' }}
      pt={{ base: 10, md: 16, lg: 32 }}
      pb={{ base: 12, md: 16 }}
      flexDirection='column'
      justifyContent='center'
      gap={{ base: 12, lg: 16 }}
      id='about-us'>
      <Flex
        w='full'
        flexDirection={{ base: 'column', lg: 'row' }}
        align={{ base: 'flex-start', lg: 'center' }}
        justify='space-between'
        gap={{ base: 16, lg: 12 }}>
        <VStack
          alignItems='flex-start'
          spacing={{ base: 6, md: 8 }}
          flex={1}
          as={motion.div}
          initial={{ opacity: 1, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          // @ts-expect-error framer types
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}>
          <Flex
            display='inline-flex'
            alignItems='center'
            gap={2}
            px={4}
            py={2}
            borderRadius='full'
            border='1px solid rgba(255, 255, 255, 0.15)'
            backgroundColor='rgba(255, 255, 255, 0.06)'
            backdropFilter='blur(8px)'>
            <Box
              w='6px'
              h='6px'
              borderRadius='full'
              bg='yellow.300'
              boxShadow='0 0 8px rgba(250, 240, 137, 0.6)'
              flexShrink={0}
            />
            <Text fontSize='sm' color='whiteAlpha.800' fontWeight='medium'>
              Like Slack Connect, but built for communities
            </Text>
          </Flex>
          <Text
            as='h1'
            color='white'
            fontSize={{ base: '44px', md: '56px', lg: '68px' }}
            lineHeight={1.04}
            fontWeight='medium'
            letterSpacing='-0.035em'
            sx={{ textWrap: 'balance' }}>
            Cross-server chat for Discord communities
          </Text>
          <Text
            color='whiteAlpha.800'
            fontSize={{ base: 'lg', md: 'xl' }}
            lineHeight={1.6}
            fontWeight='normal'
            maxW='34em'
            sx={{ textWrap: 'pretty' }}>
            Mocha is a Discord bot that lets communities create shared rooms.
            One message reaches every connected server at once. No more jumping
            between servers to stay in the loop.
          </Text>
        </VStack>
        <HeroVisual />
      </Flex>
      <AnimateOnView delay={0.3}>
        <HStack
          w='full'
          justifyContent={{ base: 'center', md: 'space-between' }}>
          <HStack w='full'>
            <Button
              as='a'
              py={6}
              px={10}
              variant='glass'
              isAnimated
              href={publicRuntimeConfig.botInvitationUrl}>
              Invite to Server
            </Button>
            <Button
              as='a'
              py={6}
              px={10}
              variant='glass-ghost'
              href='https://dash.mocha-bot.xyz'>
              Open dashboard
            </Button>
          </HStack>
          <HStack gap={8} display={{ base: 'none', md: 'flex' }}>
            {socials.map((social) => (
              <IconButton
                key={`social-${social.name}`}
                as={Link}
                href={social.href}
                isExternal
                isRound
                backgroundColor='rgba(255, 255, 255, 0.20)'
                aria-label={`Mocha on ${social.name}`}
                icon={<Icon as={social.icon} boxSize={5} color='white' />}
                _hover={{ backgroundColor: 'rgba(255, 255, 255, 0.4)' }}
              />
            ))}
          </HStack>
        </HStack>
      </AnimateOnView>
    </Flex>
  );
}
