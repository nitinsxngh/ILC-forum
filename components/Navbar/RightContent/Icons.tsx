/* eslint-disable react-hooks/rules-of-hooks */
import IconItem from "@/components/atoms/Icon";
import useCallCreatePost from "@/hooks/useCallCreatePost";
import { Flex, Icon } from "@chakra-ui/react";
import { useRouter } from "next/router";
import React from "react";
import { IconType } from "react-icons";
import { GrAdd } from "react-icons/gr";

/**
 * Displays icons in the right side of the navbar:
 *  - Github icon for the source code (not visible on mobile screen sizes)
 *  - Add icon for creating a new post (always visible)
 * @returns React.FC - icons in the right side of the navbar
 */
const icons: React.FC = () => {
  const router = useRouter();
  const { onClick } = useCallCreatePost();

  return (
    <Flex>
      <>
        {/* Always visible */}
        <IconItem icon={GrAdd} fontSize={20} onClick={onClick} />
      </>
    </Flex>
  );
};
export default icons;
