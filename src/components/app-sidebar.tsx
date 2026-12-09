"use client";

import {
  CreditCardIcon,
  FolderOpenIcon,
  HistoryIcon,
  KeyIcon,
  LogOutIcon,
  StarIcon,
} from "lucide-react";
import Link from "next/link";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useHasActiveSubscription } from "@/features/subscription/hooks/use-subscription";

const menuItems = [
  {
    title: "Home",
    items: [
      {
        title: "Workflows",
        icon: FolderOpenIcon,
        url: "/workflows",
      },
      {
        title: "Credentials",
        icon: KeyIcon,
        url: "/credentials",
      },
      {
        title: "Executions",
        icon: HistoryIcon,
        url: "/executions",
      },
    ],
  },
];

const AppSidebar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { hasActiveSubcription } = useHasActiveSubscription();

  async function handleUpgrade() {
    try {
      const result = await authClient.checkout({ slug: "pro" });
      if (result.error) {
        toast.error("Unable to start checkout", {
          description: result.error.message,
        });
      }
    } catch (reason) {
      toast.error("Unable to start checkout", {
        description:
          reason instanceof Error ? reason.message : "Please try again later.",
      });
    }
  }

  return (
    <Sidebar collapsible='icon'>
      <SidebarHeader>
        <SidebarMenuItem>
          <SidebarMenuButton
            className='gap-x-4 h-10 px-4'
            render={<Link prefetch href={"/workflows"}></Link>}
          >
            <Image
              src={"/logo.svg"}
              alt='automation'
              width={30}
              height={20}
              style={{ height: "auto" }}
            />
            <span className='font-semibold text-sm'>Automation</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarHeader>
      <SidebarContent>
        {menuItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={
                        item.url === "/"
                          ? pathname === "/"
                          : pathname.startsWith(item.url)
                      }
                      className='gap-x-4 h-10 px-4'
                      render={
                        <Link prefetch href={item.url}>
                          <item.icon className='size-4' />
                          <span>{item.title}</span>
                        </Link>
                      }
                    ></SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          {!hasActiveSubcription && (
            <SidebarMenuItem>
              <SidebarMenuButton
                tooltip={"upgrade to pro"}
                className='gap-x-4 h-10 px-4'
                onClick={handleUpgrade}
              >
                <StarIcon className='size-4' />
                <span>Upgrade to pro</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={"Billing Portal"}
              className='gap-x-4 h-10 px-4'
              onClick={() => authClient.customer.portal()}
            >
              <CreditCardIcon className='size-4' />
              <span>Billing Portal</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip={"Sign out"}
              variant={"outline"}
              className='gap-x-4 h-10 px-4'
              onClick={() =>
                authClient.signOut({
                  fetchOptions: {
                    onSuccess: () => {
                      window.localStorage.removeItem("bearer_token");
                      router.push("/auth/sign-in");
                    },
                  },
                })
              }
            >
              <LogOutIcon className='size-4' />
              <span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
