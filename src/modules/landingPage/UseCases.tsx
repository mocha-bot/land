import { Box, Flex, SimpleGrid } from '@chakra-ui/react';
import { motion } from 'framer-motion';
import NextLink from 'next/link';

import { AnimateOnView, StaggerContainer, staggerItem } from '@/components/AnimateOnView/AnimateOnView';
import { solutions } from '@/modules/solutions/data';
import { SolutionCard } from '@/modules/solutions/SolutionCard';

import { SectionHeading } from './SectionHeading';

export function UseCases() {
  return (
    <Flex
      w='full'
      flexDirection='column'
      gap={10}
      py={{ base: 10, md: 24 }}
      color='white'>
      <AnimateOnView>
        <SectionHeading
          title='Any community that outgrows one server'
          description='If your people are scattered across servers, Mocha brings the conversation together without forcing anyone to move.'
          action={
            <Box
              as={NextLink}
              href='/solutions'
              color='whiteAlpha.900'
              fontSize='sm'
              fontWeight='medium'
              textDecoration='underline'
              textUnderlineOffset='4px'
              textDecorationColor='whiteAlpha.400'
              _hover={{ textDecorationColor: 'white' }}>
              View all use cases
            </Box>
          }
        />
      </AnimateOnView>
      <StaggerContainer staggerDelay={0.08}>
        <SimpleGrid columns={[1, null, 2, 3]} gap={6}>
          {solutions.slice(0, 6).map((s) => (
            <motion.div key={s.slug} variants={staggerItem}>
              <SolutionCard solution={s} />
            </motion.div>
          ))}
        </SimpleGrid>
      </StaggerContainer>
    </Flex>
  );
}
