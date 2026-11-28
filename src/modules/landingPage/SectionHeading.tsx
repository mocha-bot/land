import { Flex, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

type SectionHeadingProps = {
  title: string;
  description?: ReactNode;
  align?: 'start' | 'center';
  action?: ReactNode;
};

/**
 * One heading style for every landing section: a single h2 with an optional
 * supporting line and an optional trailing action (e.g. "View all").
 */
export function SectionHeading({
  title,
  description,
  align = 'start',
  action,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <Flex
      w='full'
      flexDirection={{ base: 'column', md: 'row' }}
      justifyContent={centered ? 'center' : 'space-between'}
      alignItems={{ base: 'flex-start', md: 'flex-end' }}
      gap={6}>
      <Flex
        flexDirection='column'
        gap={4}
        maxW='2xl'
        alignItems={centered ? 'center' : 'flex-start'}
        textAlign={centered ? 'center' : 'left'}
        mx={centered ? 'auto' : 0}>
        <Text
          as='h2'
          color='white'
          fontSize={{ base: '30px', md: '46px' }}
          lineHeight={1.1}
          fontWeight='medium'
          letterSpacing='-0.025em'
          sx={{ textWrap: 'balance' }}>
          {title}
        </Text>
        {description && (
          <Text
            color='whiteAlpha.800'
            fontSize={{ base: 'md', md: 'lg' }}
            lineHeight={1.6}
            maxW='56ch'
            sx={{ textWrap: 'pretty' }}>
            {description}
          </Text>
        )}
      </Flex>
      {action && <Flex flexShrink={0}>{action}</Flex>}
    </Flex>
  );
}
