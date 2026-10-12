const glossary = {
  "Arch ISO": "An ISO is a disk image: a file that contains a bootable operating system environment. The Arch ISO is not the installed system yet. It is a temporary live environment used to prepare the disk and install Arch.",
  BIOS: "BIOS is older firmware that starts the computer before the operating system. Many people say BIOS even when they mean UEFI.",
  UEFI: "UEFI is modern firmware that starts the computer, finds bootloaders, and hands control to an operating system. Most modern Arch installs use UEFI.",
  "boot menu": "The boot menu is a firmware screen where you choose which device to start from, such as the internal drive or the USB stick containing the Arch ISO.",
  terminal: "A terminal is a text interface where you type commands. In the Arch ISO, most installation work happens here.",
  shell: "The shell is the program reading your commands. It splits command text into words, finds programs, and runs them.",
  command: "A command is an instruction typed into the terminal. It usually starts with a program name followed by options and arguments.",
  option: "An option changes how a command behaves. Options often start with a dash, such as -l or -S.",
  argument: "An argument is a value passed to a command, such as a file path, package name, disk name, or username.",
  "block device": "A block device is storage Linux reads and writes in blocks, such as an SSD, hard drive, USB drive, virtual disk, or partition.",
  "/dev": "/dev is the Linux directory that contains device files. Storage devices often appear there as paths such as /dev/sda or /dev/nvme0n1.",
  "device name": "A device name is Linux's current name for a piece of hardware or a partition. It is useful, but it is not permanent proof of identity by itself.",
  NVMe: "NVMe is a modern high-speed storage interface commonly used by internal SSDs. Linux names many NVMe drives with names such as nvme0n1.",
  root: "Root is the administrator account on Linux. Root can change almost anything, including files that can break the system.",
  sudo: "sudo means 'run this command with administrator privileges.' It is used after installation when you are logged in as a normal user.",
  ls: "ls lists files or directories. Beginners use it to see what is in the current folder.",
  nano: "nano is a beginner-friendly terminal text editor. It lets you edit configuration files without a graphical desktop.",
  pacman: "pacman is Arch's package manager. It installs, updates, and removes software from Arch repositories.",
  pacstrap: "pacstrap is an Arch install helper. It installs packages into a mounted target system, creating the first real files of the new Arch installation.",
  partition: "A partition is a defined region of a disk. A disk can have separate partitions for boot files, the operating system, swap, or user data.",
  filesystem: "A filesystem is the structure placed on a partition so Linux can store folders and files there. ext4 and FAT32 are common examples.",
  format: "Formatting creates a filesystem on a partition. It usually erases old data on that partition.",
  mount: "Mounting attaches a filesystem to a folder path so Linux can access it. During installation, the new system is usually mounted at /mnt.",
  fstab: "fstab is a configuration file that tells Linux which partitions to mount automatically at boot.",
  chroot: "chroot means 'change root.' It makes a folder behave like the top of the filesystem, so commands run as if they are inside the new Arch install.",
  hostname: "A hostname is the computer's network name. It is how the machine identifies itself locally.",
  locale: "A locale controls language, character encoding, date formats, sorting rules, and similar regional behavior.",
  "time zone": "A time zone tells the system how to translate universal time into local clock time for logs, file timestamps, calendars, and the desktop clock.",
  "hardware detection": "Hardware detection means reading what CPU, graphics card, network device, audio device, and USB devices the machine actually has before choosing packages.",
  lscpu: "lscpu prints CPU details such as vendor and model. It helps decide whether Intel or AMD CPU microcode applies.",
  lspci: "lspci lists PCI devices such as graphics cards, Wi-Fi adapters, Ethernet adapters, storage controllers, and audio controllers.",
  lsusb: "lsusb lists USB devices. It helps identify USB Wi-Fi adapters, Bluetooth adapters, webcams, audio devices, and installation media.",
  rfkill: "rfkill shows whether wireless radios such as Wi-Fi or Bluetooth are blocked by software or hardware.",
  GPU: "GPU means graphics processing unit. The GPU determines which graphics driver path is appropriate.",
  Mesa: "Mesa provides open-source OpenGL drivers and related graphics pieces used by many Intel and AMD graphics setups.",
  NVIDIA: "NVIDIA is a GPU vendor. NVIDIA systems often need a separate driver decision instead of the Mesa-only path used by many Intel and AMD systems.",
  Vulkan: "Vulkan is a graphics API used by many games and graphics applications. On Arch, Intel and AMD Vulkan support use different Mesa split packages.",
  DNS: "DNS is the internet's naming system. It translates names like archlinux.org into IP addresses computers can connect to.",
  network: "Networking is the collection of hardware, addresses, routes, DNS, and services that let the computer communicate with other machines.",
  firewall: "A firewall is a network policy tool that decides which traffic is allowed or blocked.",
  inbound: "Inbound traffic is network traffic coming into the computer from another device.",
  outbound: "Outbound traffic is network traffic leaving the computer toward another device or service.",
  UFW: "UFW means Uncomplicated Firewall. It is a simpler command-line interface for managing firewall rules.",
  process: "A process is a running program or command. A browser, terminal, shell, service, or script can all have one or more processes.",
  fork: "Fork means a process creates another process. A runaway fork loop can create processes very quickly until the system becomes slow or unusable.",
  nproc: "nproc means number of processes in limit settings. It controls how many processes a user/session is allowed to have.",
  ulimit: "ulimit is a shell built-in that reads or sets resource limits for the current shell session and processes started from it.",
  PAM: "PAM means Pluggable Authentication Modules. It is part of the login/authentication stack that can apply account and session rules.",
  "limits.conf": "/etc/security/limits.conf is a PAM limits configuration file. It can set persistent limits such as maximum process count for users or groups.",
  "soft limit": "A soft limit is the normal active limit a session starts with. It may be lower than the hard limit.",
  "hard limit": "A hard limit is the ceiling for a resource. Normal users generally cannot raise their soft limit above the hard limit.",
  cgroup: "A cgroup is a Linux kernel control group. It groups processes so resource controls can be applied to them.",
  "systemd slice": "A systemd slice is a group unit used to organize and limit other units, services, sessions, or user workloads.",
  "drop-in": "A systemd drop-in is an extra configuration file placed in a .d directory to override or extend a unit without replacing the whole unit file.",
  CPUQuota: "CPUQuota is a systemd resource-control setting that caps CPU time for a unit or slice as a percentage.",
  MemoryMax: "MemoryMax is a systemd resource-control setting that caps memory usage for a unit or slice.",
  TasksMax: "TasksMax is a systemd setting that limits the number of tasks/processes allowed in a unit or slice.",
  "login shell": "A login shell is the shell program started for a user when they log in. It affects what command environment they receive.",
  "restricted shell": "A restricted shell is a shell configured to limit some user actions. It is not a complete security boundary by itself.",
  "/etc/shells": "/etc/shells is a file listing valid login shells known to the system.",
  rbash: "rbash is bash started in restricted mode. It limits some shell features, but it must be combined with careful permissions and is not a sandbox.",
  htop: "htop is an interactive terminal process viewer. It shows running processes, CPU use, memory use, users, and process relationships.",
  PID: "PID means process ID. It is the number the system uses to identify one running process.",
  PPID: "PPID means parent process ID. It points to the process that started another process.",
  "process tree": "A process tree shows parent and child relationships between processes.",
  "runaway process": "A runaway process is a process that consumes resources unexpectedly or creates too many child processes.",
  pstree: "pstree prints processes as a tree so parent and child relationships are easier to see.",
  wc: "wc means word count. With -l, it counts lines.",
  alert: "An alert is a notification that a measured condition crossed a chosen threshold.",
  metric: "A metric is a measured value over time, such as process count, CPU use, memory use, or fork rate.",
  threshold: "A threshold is the line where a normal value becomes worth attention, such as more than 500 processes.",
  "fork rate": "Fork rate means how quickly new processes are being created over time.",
  "false positive": "A false positive is an alert that fires even though there is no real problem.",
  signal: "A signal is a message sent to a process. Some signals ask a process to stop; stronger signals force it to stop.",
  SIGTERM: "SIGTERM is a termination signal that asks a process to exit cleanly.",
  SIGKILL: "SIGKILL is a force-kill signal. The process cannot catch it or clean up first.",
  pkill: "pkill sends signals to processes selected by name or other matching rules. It can affect more than one process.",
  "root cause": "Root cause means the original trigger or configuration that caused the problem, not just the visible symptom.",
  journalctl: "journalctl reads systemd journal logs. Logs can show whether a service repeatedly started or failed.",
  "package source": "Package source means where a file or program came from, such as an official Arch package, the AUR, a manually downloaded script, or a local file.",
  "service config": "A service config is configuration that controls how a systemd service starts, stops, restarts, and runs commands.",
  NetworkManager: "NetworkManager is a system service and set of tools that manage wired and Wi-Fi connections after the installed system boots.",
  PipeWire: "PipeWire is the modern Linux media server. It routes audio and video between apps, microphones, speakers, Bluetooth devices, and screen capture tools.",
  WirePlumber: "WirePlumber is PipeWire's session manager. It watches devices and apps, then decides how PipeWire should connect them.",
  Firefox: "Firefox is a graphical web browser. On a fresh Arch install it must be installed as a package before it can be used.",
  bootloader: "A bootloader is the small program UEFI starts from disk. It loads Linux and starts the installed system.",
  GRUB: "GRUB is the GNU GRand Unified Bootloader. It can boot Linux on both UEFI and legacy BIOS systems, but the install command differs by boot mode.",
  systemd: "systemd is the init and service manager used by Arch. It starts services during boot and manages many system-level tasks.",
  service: "A service is a background program managed by systemd, such as NetworkManager or PipeWire user services.",
  daemon: "A daemon is a background process. Services often start daemons and keep them running.",
  package: "A package is a bundled piece of software installed by pacman. It includes files, metadata, dependencies, and version information.",
  repository: "A repository is a trusted package collection that pacman can download from.",
  mirror: "A mirror is a server that hosts copies of Arch package repositories. A nearby, working mirror makes installs faster and more reliable.",
  kernel: "The kernel is the core of Linux. It talks to hardware, manages memory and processes, and provides the base that the rest of the system uses.",
  firmware: "Firmware is low-level code needed by hardware such as Wi-Fi cards, GPUs, Bluetooth adapters, and storage controllers.",
  initramfs: "The initramfs is an early boot filesystem loaded before the real root filesystem. It contains tools and drivers needed to start the installed system.",
  UUID: "A UUID is a stable identifier for a filesystem or partition. fstab commonly uses UUIDs because device names like /dev/sda can change.",
  ESP: "The EFI System Partition is a FAT32 partition where UEFI firmware looks for bootloader files.",
  "loader entry": "A loader entry is a small configuration file that tells a boot manager which kernel to start, which initramfs files to load, and which kernel command line options to pass.",
  "kernel command line": "The kernel command line is a list of options passed to Linux at boot. For an Arch root filesystem, it commonly includes a root= identifier and read/write mode.",
  initrd: "An initrd or initramfs image is loaded early in boot before the real root filesystem is mounted. In Arch entry files, initrd lines usually point to microcode and the generated initramfs image.",
  PARTUUID: "A PARTUUID is a stable partition identifier stored in the partition table. It identifies the partition itself rather than the filesystem inside it.",
  MBR: "MBR is an older disk partition table and boot layout. In BIOS mode, boot code can live in the disk's boot sector and post-MBR gap when available.",
  GPT: "GPT is the modern GUID Partition Table. It works with UEFI and can also work with BIOS, but BIOS GRUB on GPT normally needs a tiny BIOS boot partition.",
  "BIOS boot partition": "A BIOS boot partition is a tiny unformatted GPT partition used by GRUB in legacy BIOS mode to store its core image. It is not the EFI System Partition.",
  swap: "Swap is disk space Linux can use as overflow memory or for hibernation. It is slower than RAM but can prevent some out-of-memory failures.",
  "desktop environment": "A desktop environment is the graphical workspace: panels, menus, settings, file manager, session tools, and default apps.",
  "display server": "A display server provides the graphical layer that windows draw on. Xorg is the traditional display server used by many desktop setups.",
  Xorg: "Xorg is the X Window System display server. It provides the graphical foundation for Xfce in this beginner path.",
  Xfce: "Xfce is a lightweight desktop environment with a panel, window manager, settings tools, file manager, and terminal.",
  "display manager": "A display manager shows the graphical login screen and starts the selected desktop session after login.",
  LightDM: "LightDM is a lightweight display manager. In this path it shows the login screen and starts the Xfce session.",
  greeter: "A greeter is the visual login UI used by a display manager. lightdm-gtk-greeter is the GTK login screen for LightDM.",
  session: "A desktop session is the set of programs started after login, such as the window manager, panel, settings service, and desktop background.",
  "IP address": "An IP address is a numeric network address assigned to a device so other devices can send packets to it.",
  route: "A route tells the system where to send network packets. The default route usually points to the router that reaches the internet.",
  "mount point": "A mount point is the directory where a filesystem is attached, such as /mnt or /mnt/boot.",
  mountpoints: "Mountpoints are the directories where filesystems are currently attached. In lsblk output, they help reveal which partitions are in use.",
  transport: "Transport describes how storage is connected, such as USB, SATA, NVMe, or virtual. It is one clue for identifying a disk.",
  serial: "A serial number is a hardware identifier reported by some devices. It can help distinguish two drives with similar size or model.",
  "serial console": "A serial console is a text console exposed through a serial device such as ttyS0. It is useful for headless VM testing because boot messages and login prompts can be captured without a graphical window.",
  symlink: "A symbolic link is a filesystem pointer from one path to another. It is often used for configuration paths like /etc/localtime.",
  wheel: "wheel is the traditional administrator group on Arch. Users in wheel can be allowed to run sudo.",
  visudo: "visudo safely edits the sudoers file and checks syntax before saving, which helps avoid locking out administrator access.",
  iwctl: "iwctl is the interactive command-line tool for iwd, the wireless daemon available in the Arch ISO for Wi-Fi setup.",
  lsblk: "lsblk means list block devices. It shows disks, partitions, sizes, device types, models, transports, serials, and mountpoints depending on the options used.",
  "/mnt": "/mnt is a temporary mount directory commonly used during Arch installation. The new system's root filesystem is usually attached there before pacstrap runs.",
  "/etc/security/limits.conf": "/etc/security/limits.conf is the full path to the PAM limits configuration file. It can set persistent process, file, memory, and login-session limits.",
  "/etc": "/etc is the Linux directory that stores many system-wide configuration files.",
  security: "Security means reducing risk through careful defaults, least privilege, updates, verification, backups, and respect for other people's accounts and privacy.",
  privacy: "Privacy means not reading, exposing, copying, or changing another person's files, accounts, sessions, messages, keys, or data without permission.",
  ALSA: "ALSA, the Advanced Linux Sound Architecture, is the lower-level Linux sound layer that exposes audio hardware. PipeWire usually sits above it for everyday desktop audio routing."
};

const glossaryDetails = {
  sudo: {
    appears: "Commands such as sudo pacman -S firefox, sudo systemctl enable lightdm, and sudo nano /etc/security/limits.conf.",
    example: "sudo pacman -S firefox means run pacman as an administrator and install Firefox.",
    safety: "sudo is powerful. Use it only when the command needs administrator access and you understand the path, package, service, or account being changed."
  },
  ls: {
    appears: "Simple inspection commands such as ls /mnt.",
    example: "ls /mnt means list what is inside the /mnt directory.",
    safety: "ls reads directory contents. It does not erase data by itself."
  },
  lsblk: {
    appears: "Disk discovery and safety checkpoints before partitioning, formatting, mounting, and fstab generation.",
    example: "lsblk -o NAME,SIZE,TYPE,MODEL,TRAN,SERIAL,MOUNTPOINTS means list block devices and show those exact columns.",
    safety: "lsblk is inspection-only, but the decisions made from its output can be dangerous. Do not guess which disk is the target."
  },
  nano: {
    appears: "File edits such as nano /etc/locale.gen and sudo nano /etc/security/limits.conf.",
    example: "nano /path/to/file means open that exact file path in the nano text editor.",
    safety: "nano can change important files. Before saving, compare the exact full file contents the app shows with what is on screen."
  },
  mount: {
    appears: "Commands that attach the target root, EFI, or boot partition under /mnt.",
    example: "mount /dev/sda2 /mnt means attach the filesystem on /dev/sda2 at the /mnt directory.",
    safety: "Mounting the wrong partition can make later commands install or configure the wrong place. Confirm with lsblk before continuing."
  },
  root: {
    appears: "Root account, root filesystem, root partition, root= kernel option, and chroot.",
    example: "Root can mean the administrator user or the top filesystem location /, depending on context.",
    safety: "When a page says root, read the surrounding words. Root user and root partition are different ideas."
  },
  UUID: {
    appears: "fstab, bootloader entries, persistent block-device naming, and filesystem identity checks.",
    example: "UUID=abcd-1234 tells Linux to find a filesystem by stable identifier instead of a changeable name like /dev/sda2.",
    safety: "A wrong UUID can make the system mount the wrong filesystem or fail to boot. Copy UUIDs exactly."
  },
  DNS: {
    appears: "Network checks before package installs, Firefox setup, and troubleshooting name-resolution failures.",
    example: "ping archlinux.org needs DNS because the name archlinux.org must be translated into an IP address first.",
    safety: "If DNS is broken, do not assume pacman or Firefox is broken. Separate IP connectivity from name lookup."
  },
  "/mnt": {
    appears: "Mount, pacstrap, genfstab, and inspection commands during installation.",
    example: "ls /mnt means list what is inside the temporary install mount directory.",
    safety: "If /mnt is empty when it should contain the target system, stop and check mounts before installing or generating fstab."
  },
  "/etc/security/limits.conf": {
    appears: "Persistent process-limit hardening with PAM limits.",
    example: "sudo nano /etc/security/limits.conf means edit the system-wide PAM limits configuration file as administrator.",
    safety: "Bad limits can block terminals, desktops, shells, or services. Keep a recovery login path and use conservative values."
  },
  PAM: {
    appears: "Login/session rules, limits.conf, and account safety warnings.",
    example: "PAM applies rules during authentication and session setup, so limits can take effect when a user logs in.",
    safety: "PAM mistakes can affect logins. Never edit PAM-related files without a recovery plan."
  },
  "soft limit": {
    appears: "limits.conf lines that define the normal active value for a resource.",
    example: "@students soft nproc 500 means users in the students group normally start with a 500-process limit.",
    safety: "A soft limit that is too low can break normal applications. Test carefully."
  },
  "hard limit": {
    appears: "limits.conf lines that define the ceiling a normal user cannot exceed.",
    example: "@students hard nproc 1000 means users in the students group cannot raise nproc above 1000.",
    safety: "A hard limit that is too low can be hard for the user to work around without administrator help."
  },
  nproc: {
    appears: "ulimit -u, limits.conf, process-count controls, fork-risk hardening, and safety monitoring.",
    example: "nproc=500 or nproc 500 means limit the number of processes/tasks a user/session may create.",
    safety: "nproc helps prevent runaway process creation, but values must leave room for a normal desktop, browser, terminal, and services."
  },
  systemd: {
    appears: "Services, boot, NetworkManager, LightDM, PipeWire user services, cgroups, and resource controls.",
    example: "systemctl status NetworkManager asks systemd for NetworkManager's current service state.",
    safety: "Starting, enabling, or changing services can affect boot, network, login, and security behavior."
  },
  process: {
    appears: "Safety hardening, htop, ps, pstree, kill, fork-rate, and root-cause sections.",
    example: "A terminal shell, Firefox tab process, background service, and install command can each be processes.",
    safety: "Killing a process can close unsaved work. Inspect ownership, PID, PPID, and command first."
  },
  privacy: {
    appears: "Safety reminders around monitoring, process inspection, shell access, logs, and other users.",
    example: "Respect privacy means do not inspect someone else's files, sessions, messages, logs, or accounts without permission.",
    safety: "This guide is for systems you own or administer with permission."
  }
};

const officialSources = {
  installGuide: {
    label: "ArchWiki: Installation guide",
    url: "https://wiki.archlinux.org/title/Installation_guide",
    note: "Canonical install sequence for booting the ISO, preparing disks, installing packages, chrooting, and basic system configuration."
  },
  usbInstall: {
    label: "ArchWiki: USB flash installation medium",
    url: "https://wiki.archlinux.org/title/USB_flash_installation_medium",
    note: "Official guidance for creating the bootable USB installer."
  },
  networkConfig: {
    label: "ArchWiki: Network configuration",
    url: "https://wiki.archlinux.org/title/Network_configuration",
    note: "Network interfaces, addresses, routing, and setup concepts."
  },
  dns: {
    label: "ArchWiki: Domain name resolution",
    url: "https://wiki.archlinux.org/title/Domain_name_resolution",
    note: "DNS resolver behavior and troubleshooting concepts."
  },
  networkManager: {
    label: "ArchWiki: NetworkManager",
    url: "https://wiki.archlinux.org/title/NetworkManager",
    note: "NetworkManager service setup and connection management."
  },
  partitioning: {
    label: "ArchWiki: Partitioning",
    url: "https://wiki.archlinux.org/title/Partitioning",
    note: "Disk layout, partition tables, and partition purpose."
  },
  fileSystems: {
    label: "ArchWiki: File systems",
    url: "https://wiki.archlinux.org/title/File_systems",
    note: "Filesystem types, creation, and mounting background."
  },
  persistentBlockDeviceNaming: {
    label: "ArchWiki: Persistent block device naming",
    url: "https://wiki.archlinux.org/title/Persistent_block_device_naming",
    note: "Background on why kernel device names can change and why stable identifiers matter."
  },
  lsblkMan: {
    label: "Manual: lsblk(8)",
    url: "https://man.archlinux.org/man/lsblk.8",
    note: "Official command reference for listing block devices and output columns."
  },
  efiSystemPartition: {
    label: "ArchWiki: EFI system partition",
    url: "https://wiki.archlinux.org/title/EFI_system_partition",
    note: "UEFI boot partition requirements and mount points."
  },
  generalRecommendations: {
    label: "ArchWiki: General recommendations",
    url: "https://wiki.archlinux.org/title/General_recommendations",
    note: "Post-install system setup topics after the base install."
  },
  security: {
    label: "ArchWiki: Security",
    url: "https://wiki.archlinux.org/title/Security",
    note: "General Arch security recommendations and defensive system-hardening context."
  },
  ufw: {
    label: "ArchWiki: Uncomplicated Firewall",
    url: "https://wiki.archlinux.org/title/Uncomplicated_Firewall",
    note: "ArchWiki guidance for UFW firewall setup and service usage."
  },
  ufwPackage: {
    label: "Arch package: ufw",
    url: "https://archlinux.org/packages/extra/any/ufw/",
    note: "Official Arch package page for Uncomplicated Firewall."
  },
  bashMan: {
    label: "Manual: bash(1)",
    url: "https://man.archlinux.org/man/bash.1",
    note: "Official shell manual covering built-ins such as ulimit and shell session behavior."
  },
  limitsConfMan: {
    label: "Manual: limits.conf(5)",
    url: "https://man.archlinux.org/man/limits.conf.5",
    note: "Official reference for PAM limits.conf syntax, domains, types, items, and values."
  },
  pam: {
    label: "ArchWiki: PAM",
    url: "https://wiki.archlinux.org/title/PAM",
    note: "ArchWiki page for Pluggable Authentication Modules and login/session behavior."
  },
  systemdResourceControlMan: {
    label: "Manual: systemd.resource-control(5)",
    url: "https://man.archlinux.org/man/systemd.resource-control.5",
    note: "Official systemd resource-control reference for CPU, memory, task, and cgroup-backed controls."
  },
  systemdSliceMan: {
    label: "Manual: systemd.slice(5)",
    url: "https://man.archlinux.org/man/systemd.slice.5",
    note: "Official systemd slice unit reference."
  },
  systemdUnitMan: {
    label: "Manual: systemd.unit(5)",
    url: "https://man.archlinux.org/man/systemd.unit.5",
    note: "Official systemd unit and drop-in configuration reference."
  },
  chshMan: {
    label: "Manual: chsh(1)",
    url: "https://man.archlinux.org/man/chsh.1",
    note: "Official command reference for changing a user's login shell."
  },
  shellsMan: {
    label: "Manual: shells(5)",
    url: "https://man.archlinux.org/man/shells.5",
    note: "Official reference for /etc/shells."
  },
  bashRestrictedMan: {
    label: "Manual: bash restricted shell",
    url: "https://man.archlinux.org/man/bash.1#RESTRICTED_SHELL",
    note: "Official bash manual section describing restricted shell behavior."
  },
  htopPackage: {
    label: "Arch package: htop",
    url: "https://archlinux.org/packages/extra/x86_64/htop/",
    note: "Official Arch package page for htop."
  },
  usersGroups: {
    label: "ArchWiki: Users and groups",
    url: "https://wiki.archlinux.org/title/Users_and_groups",
    note: "User accounts, groups, and normal-user setup."
  },
  sudo: {
    label: "ArchWiki: sudo",
    url: "https://wiki.archlinux.org/title/Sudo",
    note: "Administrator privileges for normal user accounts."
  },
  locale: {
    label: "ArchWiki: Locale",
    url: "https://wiki.archlinux.org/title/Locale",
    note: "Language, encoding, and regional settings."
  },
  systemTime: {
    label: "ArchWiki: System time",
    url: "https://wiki.archlinux.org/title/System_time",
    note: "Time zone, hardware clock, and time sync concepts."
  },
  bootLoader: {
    label: "ArchWiki: Arch boot process",
    url: "https://wiki.archlinux.org/title/Arch_boot_process",
    note: "How firmware, bootloaders, the kernel, and userspace fit together."
  },
  systemdBoot: {
    label: "ArchWiki: systemd-boot",
    url: "https://wiki.archlinux.org/title/Systemd-boot",
    note: "One official bootloader path for UEFI systems."
  },
  systemdBootMan: {
    label: "Manual: systemd-boot(7)",
    url: "https://man.archlinux.org/man/systemd-boot.7",
    note: "Official description of systemd-boot, boot entry locations, and UEFI-only behavior."
  },
  bootctlMan: {
    label: "Manual: bootctl(1)",
    url: "https://man.archlinux.org/man/bootctl.1",
    note: "Official command reference for installing, checking, and managing systemd-boot."
  },
  loaderConfMan: {
    label: "Manual: loader.conf(5)",
    url: "https://man.archlinux.org/man/loader.conf.5",
    note: "Official configuration file reference for systemd-boot loader settings."
  },
  grub: {
    label: "ArchWiki: GRUB",
    url: "https://wiki.archlinux.org/title/GRUB",
    note: "Common bootloader option for UEFI and BIOS systems."
  },
  grubInstallMan: {
    label: "Manual: grub-install(8)",
    url: "https://man.archlinux.org/man/grub-install.8",
    note: "Official command reference for installing GRUB to EFI and BIOS targets."
  },
  grubMkconfigMan: {
    label: "Manual: grub-mkconfig(8)",
    url: "https://man.archlinux.org/man/grub-mkconfig.8",
    note: "Official command reference for generating a GRUB configuration file."
  },
  grubPackage: {
    label: "Arch package: grub",
    url: "https://archlinux.org/packages/core/x86_64/grub/",
    note: "Official package page for GNU GRUB on Arch."
  },
  efibootmgrPackage: {
    label: "Arch package: efibootmgr",
    url: "https://archlinux.org/packages/core/x86_64/efibootmgr/",
    note: "Official package page for the EFI boot manager userspace tool used by GRUB EFI installs."
  },
  xorg: {
    label: "ArchWiki: Xorg",
    url: "https://wiki.archlinux.org/title/Xorg",
    note: "Display server background and Xorg setup guidance."
  },
  xfce: {
    label: "ArchWiki: Xfce",
    url: "https://wiki.archlinux.org/title/Xfce",
    note: "Official ArchWiki page for installing and starting Xfce."
  },
  lightdm: {
    label: "ArchWiki: LightDM",
    url: "https://wiki.archlinux.org/title/LightDM",
    note: "Official ArchWiki page for LightDM display manager setup."
  },
  displayManager: {
    label: "ArchWiki: Display manager",
    url: "https://wiki.archlinux.org/title/Display_manager",
    note: "Background on graphical login managers and enabling them."
  },
  xorgServerPackage: {
    label: "Arch package: xorg-server",
    url: "https://archlinux.org/packages/extra/x86_64/xorg-server/",
    note: "Official package page for the Xorg X server."
  },
  xfce4Group: {
    label: "Arch package group: xfce4",
    url: "https://archlinux.org/groups/x86_64/xfce4/",
    note: "Official Arch package group for the core Xfce desktop components."
  },
  lightdmPackage: {
    label: "Arch package: lightdm",
    url: "https://archlinux.org/packages/extra/x86_64/lightdm/",
    note: "Official package page for LightDM."
  },
  lightdmGtkGreeterPackage: {
    label: "Arch package: lightdm-gtk-greeter",
    url: "https://archlinux.org/packages/extra/x86_64/lightdm-gtk-greeter/",
    note: "Official package page for the GTK greeter used by LightDM."
  },
  sudoPackage: {
    label: "Arch package: sudo",
    url: "https://archlinux.org/packages/core/x86_64/sudo/",
    note: "Official package page for sudo."
  },
  nanoPackage: {
    label: "Arch package: nano",
    url: "https://archlinux.org/packages/core/x86_64/nano/",
    note: "Official package page for nano."
  },
  pipewirePulsePackage: {
    label: "Arch package: pipewire-pulse",
    url: "https://archlinux.org/packages/extra/x86_64/pipewire-pulse/",
    note: "Official package page for PipeWire's PulseAudio-compatible server."
  },
  pavucontrolPackage: {
    label: "Arch package: pavucontrol",
    url: "https://archlinux.org/packages/extra/x86_64/pavucontrol/",
    note: "Official package page for PulseAudio Volume Control."
  },
  xfce4TerminalPackage: {
    label: "Arch package: xfce4-terminal",
    url: "https://archlinux.org/packages/extra/x86_64/xfce4-terminal/",
    note: "Official package page for the Xfce terminal emulator."
  },
  thunarPackage: {
    label: "Arch package: thunar",
    url: "https://archlinux.org/packages/extra/x86_64/thunar/",
    note: "Official package page for the Xfce file manager."
  },
  pacman: {
    label: "ArchWiki: pacman",
    url: "https://wiki.archlinux.org/title/Pacman",
    note: "Arch package manager usage and package database concepts."
  },
  pacstrapMan: {
    label: "Manual: pacstrap(8)",
    url: "https://man.archlinux.org/man/pacstrap.8",
    note: "Official command reference for installing packages into a new root."
  },
  genfstabMan: {
    label: "Manual: genfstab(8)",
    url: "https://man.archlinux.org/man/genfstab.8",
    note: "Official command reference for generating fstab entries."
  },
  archChrootMan: {
    label: "Manual: arch-chroot(8)",
    url: "https://man.archlinux.org/man/arch-chroot.8",
    note: "Official command reference for entering the installed system."
  },
  systemctlMan: {
    label: "Manual: systemctl(1)",
    url: "https://man.archlinux.org/man/systemctl.1",
    note: "Official command reference for controlling systemd services."
  },
  pipewire: {
    label: "ArchWiki: PipeWire",
    url: "https://wiki.archlinux.org/title/PipeWire",
    note: "Audio/video routing, PulseAudio compatibility, and session setup."
  },
  wireplumber: {
    label: "ArchWiki: WirePlumber",
    url: "https://wiki.archlinux.org/title/WirePlumber",
    note: "PipeWire session manager configuration and policy behavior."
  },
  alsa: {
    label: "ArchWiki: ALSA",
    url: "https://wiki.archlinux.org/title/Advanced_Linux_Sound_Architecture",
    note: "Lower-level Linux sound subsystem background."
  },
  firefox: {
    label: "Arch package: firefox",
    url: "https://archlinux.org/packages/extra/x86_64/firefox/",
    note: "Official package page for Firefox in Arch repositories."
  },
  networkManagerPackage: {
    label: "Arch package: networkmanager",
    url: "https://archlinux.org/packages/extra/x86_64/networkmanager/",
    note: "Official package page for NetworkManager."
  },
  pipewirePackage: {
    label: "Arch package: pipewire",
    url: "https://archlinux.org/packages/extra/x86_64/pipewire/",
    note: "Official package page for PipeWire."
  },
  wireplumberPackage: {
    label: "Arch package: wireplumber",
    url: "https://archlinux.org/packages/extra/x86_64/wireplumber/",
    note: "Official package page for WirePlumber."
  },
  mesaPackage: {
    label: "Arch package: mesa",
    url: "https://archlinux.org/packages/extra/x86_64/mesa/",
    note: "Official package page for Mesa open-source OpenGL drivers."
  },
  vulkanIntelPackage: {
    label: "Arch package: vulkan-intel",
    url: "https://archlinux.org/packages/extra/x86_64/vulkan-intel/",
    note: "Official package page for Intel Vulkan driver support."
  },
  vulkanRadeonPackage: {
    label: "Arch package: vulkan-radeon",
    url: "https://archlinux.org/packages/extra/x86_64/vulkan-radeon/",
    note: "Official package page for Radeon Vulkan driver support."
  },
  nvidiaOpenPackage: {
    label: "Arch package: nvidia-open",
    url: "https://archlinux.org/packages/extra/x86_64/nvidia-open/",
    note: "Official package page for NVIDIA open kernel modules."
  },
  nvidiaUtilsPackage: {
    label: "Arch package: nvidia-utils",
    url: "https://archlinux.org/packages/extra/x86_64/nvidia-utils/",
    note: "Official package page for NVIDIA userspace utilities and libraries."
  },
  archWikiDocsPackage: {
    label: "Arch package: arch-wiki-docs",
    url: "https://archlinux.org/packages/extra/any/arch-wiki-docs/",
    note: "Official package for offline ArchWiki pages."
  },
  archWikiLitePackage: {
    label: "Arch package: arch-wiki-lite",
    url: "https://archlinux.org/packages/extra/any/arch-wiki-lite/",
    note: "Official package for console-searchable ArchWiki text."
  },
  hyprland: {
    label: "ArchWiki: Hyprland",
    url: "https://wiki.archlinux.org/title/Hyprland",
    note: "Official ArchWiki page for installing and starting Hyprland."
  }
};

function sourceRefs(...keys) {
  return keys.map((key) => officialSources[key]);
}

const sections = [
  {
    title: "Before You Start",
    summary: "Prepare a second screen, understand the ISO, and know what can be erased.",
    sources: sourceRefs("installGuide", "usbInstall", "archWikiDocsPackage", "archWikiLitePackage"),
    blocks: [
      {
        type: "goal",
        title: "Goal",
        text: "Make sure the learner knows what machine they are installing onto, what device they are reading this guide from, and what data is at risk."
      },
      {
        type: "explain",
        title: "What the Arch ISO is",
        text: "The Arch ISO is a temporary operating system that runs from the USB stick. It gives you tools to create the real installation on the internal drive. When you reboot without the USB, the ISO disappears unless you installed a system to disk."
      },
      {
        type: "warn",
        title: "What will be erased",
        text: "Disk setup can erase the selected drive. The guide must repeatedly ask the learner to compare disk sizes and names before formatting anything."
      }
    ],
    commands: [
      {
        label: "Check the keyboard layout",
        sources: sourceRefs("installGuide"),
        command: "localectl list-keymaps",
        purpose: "Shows available keyboard layouts in the live ISO.",
        words: [
          ["localectl", "A systemd command-line tool used to query and change system locale and keyboard layout settings."],
          [" ", "A space character used to separate the utility name from its command argument."],
          ["list-keymaps", "The command argument that instructs localectl to print all available keyboard layout keymap names."]
        ],
        expected: "A long list such as us, uk, de, fr, es, and many more.",
        fails: "If the output is long, press q if it opens in a pager. Most US keyboards can continue with the default layout."
      },
      {
        label: "Set a non-US keyboard layout",
        sources: sourceRefs("installGuide"),
        command: "loadkeys uk",
        purpose: "Changes the keyboard layout in the live ISO. Replace uk with the layout you need.",
        words: [
          ["loadkeys", "A console utility that tells the Linux kernel to load a translation table for keyboard input, re-mapping physical keystrokes to target characters on your terminal."],
          [" ", "A space character used to separate the command name (loadkeys) from its layout argument."],
          ["uk", "United Kingdom keyboard layout name. This is the argument passed to specify the target keyboard configuration. If you do not use a UK keyboard, replace this code with your target layout (e.g. 'us', 'de', 'fr', 'es')."]
        ],
        expected: "Usually no output. The keyboard should type using the selected layout.",
        fails: "If it says the keymap cannot be found, run localectl list-keymaps and choose an exact name."
      }
    ],
    terms: ["Arch ISO", "terminal", "shell", "command", "option", "argument"]
  },
  {
    title: "Boot Into The ISO",
    summary: "Choose the USB from firmware and confirm the live environment can reach the internet.",
    sources: sourceRefs("installGuide", "networkConfig", "dns"),
    blocks: [
      {
        type: "explain",
        title: "BIOS, UEFI, and the boot menu",
        text: "Before Linux starts, firmware runs first. The boot menu lets you choose the USB stick instead of the internal drive. UEFI systems often show entries like 'UEFI: SanDisk' or the USB model name."
      },
      {
        type: "checkpoint",
        title: "Checkpoint",
        text: "You should see an Arch Linux shell prompt. That means the computer is running the temporary ISO environment."
      }
    ],
    commands: [
      {
        label: "Confirm UEFI mode",
        sources: sourceRefs("installGuide", "efiSystemPartition"),
        command: "ls /sys/firmware/efi/efivars",
        purpose: "Checks whether the ISO booted in UEFI mode by listing UEFI variable files.",
        words: [
          ["ls", "List. A utility that lists directory files, folders, and attributes."],
          [" ", "A space character used to separate the utility name from the directory path argument."],
          ["/sys/firmware/efi/efivars", "The absolute kernel directory path exposing UEFI motherboard firmware configurations. If this path is empty or missing, the kernel was booted in legacy BIOS mode."]
        ],
        expected: "Many filenames are printed. That means UEFI mode is active.",
        fails: "If it says the path does not exist, the machine may be in legacy BIOS mode. Reboot and choose the UEFI version of the USB entry if available."
      },
      {
        label: "Check network reachability",
        sources: sourceRefs("installGuide", "networkConfig", "dns"),
        command: "ping -c 3 archlinux.org",
        purpose: "Tests whether the computer can resolve a domain name and send packets to the internet.",
        words: [
          ["ping", "A utility that sends ICMP Echo Request packets to network hosts to test reachability and round-trip delay."],
          [" ", "A space character used to separate the command name from its options flag."],
          ["-c 3", "The packet count option flag that tells ping to send exactly three packets and then stop, preventing the command from running infinitely."],
          [" ", "A space character used to separate the options flag from the domain name argument."],
          ["archlinux.org", "The target domain name being pinged. The system resolver must translate this name into an IP address using DNS before packets can be sent."]
        ],
        expected: "Replies with times in ms and a summary showing 0% packet loss.",
        fails: "If it says temporary failure in name resolution, DNS is failing. If it says network unreachable, the connection itself is not ready."
      }
    ],
    terms: ["BIOS", "UEFI", "boot menu", "network", "DNS"]
  },
  {
    title: "Disk Setup",
    summary: "Identify the real disk, create partitions, format them, and mount them under /mnt.",
    sources: sourceRefs("installGuide", "partitioning", "fileSystems", "efiSystemPartition"),
    blocks: [
      {
        type: "warn",
        title: "Danger zone",
        text: "This is the part that can destroy data. A beginner guide should make the learner write down the target disk name and size before any partitioning command."
      },
      {
        type: "explain",
        title: "Partition, format, mount",
        text: "Partitioning divides the drive into regions. Formatting puts a filesystem on a partition. Mounting attaches that filesystem to a folder so the installer can place files inside it."
      }
    ],
    commands: [
      {
        label: "List disks and partitions",
        sources: sourceRefs("installGuide", "partitioning"),
        command: "lsblk",
        purpose: "Shows block devices: internal drives, USB sticks, and their partitions.",
        words: [
          ["lsblk", "List block devices. A console utility that queries the Linux kernel to list all connected storage drives (like NVMe SSDs, SATA SSDs, HDDs, and USB keys) and their active partition maps."]
        ],
        expected: "A tree of devices. The USB stick and internal drive should have different sizes.",
        fails: "If you cannot tell which disk is correct, stop. Unplug extra drives if possible and run lsblk again."
      },
      {
        label: "Format the Linux root partition",
        sources: sourceRefs("installGuide", "fileSystems"),
        command: "mkfs.ext4 /dev/nvme0n1p2",
        purpose: "Creates an ext4 filesystem on the root partition. Replace the device path with the correct partition.",
        words: [
          ["mkfs.ext4", "Make ext4 Filesystem. A program that formats a target partition with the ext4 journaled filesystem layout, which is the standard, reliable filesystem format used by default on Arch Linux."],
          [" ", "A space character used to separate the command name from its device argument."],
          ["/dev/nvme0n1p2", "The target block device path for the partition being formatted. /dev/ represents the device directory, nvme0n1 is the first NVMe SSD, and p2 represents its second partition."]
        ],
        expected: "Progress text ending with filesystem accounting information.",
        fails: "If it says the device is mounted, unmount it first. If the device name is wrong, do not guess."
      },
      {
        label: "Mount the new root filesystem",
        sources: sourceRefs("installGuide", "fileSystems"),
        command: "mount /dev/nvme0n1p2 /mnt",
        purpose: "Attaches the new root partition at /mnt so pacstrap can install Arch into it.",
        words: [
          ["mount", "A command that attaches the filesystem of a physical disk partition to a specific directory node in the active Linux directory tree."],
          [" ", "A space character used to separate the mount command from the source device path."],
          ["/dev/nvme0n1p2", "The source partition path containing the filesystem to mount."],
          [" ", "A space character used to separate the source device path from the destination directory path."],
          ["/mnt", "The target mount point directory. On the live ISO, /mnt is the temporary workspace where the target operating system files will be installed."]
        ],
        expected: "Usually no output. Running lsblk should show /mnt in the MOUNTPOINTS column.",
        fails: "If /mnt is busy or the partition is wrong, check lsblk before continuing."
      }
    ],
    terms: ["partition", "filesystem", "format", "mount", "ls"]
  },
  {
    title: "Install Base System",
    summary: "Use pacstrap, generate fstab, and enter the installed system with arch-chroot.",
    sources: sourceRefs("installGuide", "pacstrapMan", "genfstabMan", "archChrootMan", "pacman"),
    blocks: [
      {
        type: "explain",
        title: "Bootstrap in plain English",
        text: "Bootstrapping means using a small working environment to create a larger working system. The ISO is the small environment. pacstrap uses it to install the first packages into /mnt. After that, /mnt starts becoming a real Arch system."
      },
      {
        type: "explain",
        title: "Why chroot matters",
        text: "Before chroot, commands affect the live ISO. After arch-chroot /mnt, commands affect the new installed system. This distinction explains many beginner mistakes."
      }
    ],
    commands: [
      {
        label: "Verify mount layout before pacstrap",
        sources: sourceRefs("installGuide", "lsblkMan", "fileSystems"),
        command: "lsblk -o NAME,FSTYPE,SIZE,TYPE,MOUNTPOINTS",
        purpose: "Shows the mounted target layout before installing packages. The root partition should be mounted at /mnt, the boot or EFI partition should be mounted at /mnt/boot when that path is used, and swap should be active only when the swap-partition path was chosen.",
        words: [
          ["lsblk", "List block devices. A console utility that queries the Linux kernel to list all active storage drives and partition maps."],
          [" ", "A space character used to separate the command name from its options flag."],
          ["-o", "The output columns option flag that tells lsblk to print only the specific columns listed next."],
          [" ", "A space character used to separate the options flag from the column argument list."],
          ["NAME,FSTYPE,SIZE,TYPE,MOUNTPOINTS", "A comma-separated list of output columns. NAME is the partition device name, FSTYPE is the formatted filesystem type (like ext4, vfat, or swap), SIZE is the storage capacity, TYPE designates drive vs partition, and MOUNTPOINTS is the path where the filesystem is attached (like /mnt)."]
        ],
        expected: "The intended root partition shows /mnt. For UEFI or a separate boot partition, the intended boot partition shows /mnt/boot. If swap partition strategy is selected, swap should be active and visible through swapon --show.",
        fails: "If /mnt is missing, pacstrap would install into the wrong place. If /mnt/boot is missing for the selected UEFI/simple boot path, bootloader files may go to the wrong filesystem. Stop and fix mounts first."
      },
      {
        label: "Confirm /mnt is the mounted root filesystem",
        sources: sourceRefs("installGuide", "fileSystems"),
        command: "findmnt /mnt",
        purpose: "Confirms that /mnt is backed by the intended root partition before pacstrap writes the new Arch system there.",
        words: [
          ["findmnt", "A command-line utility used to query and display the status of mounted filesystems in the active system."],
          [" ", "A space character used to separate the command name from its directory argument."],
          ["/mnt", "The target directory path being queried to confirm what partition is mounted there."]
        ],
        expected: "A row for /mnt whose source is the mapped root partition.",
        fails: "If no row appears, mount the root partition at /mnt before running pacstrap. If the source is the wrong partition, unmount it and mount the correct root partition."
      },
      {
        label: "Confirm /mnt/boot when a boot partition is used",
        sources: sourceRefs("installGuide", "efiSystemPartition", "fileSystems"),
        command: "findmnt /mnt/boot",
        purpose: "Confirms the boot mount used by the simple UEFI paths. In this walkthrough, the EFI System Partition is mounted at /mnt/boot before pacstrap and later appears as /boot inside the installed system.",
        words: [
          ["findmnt", "A command-line utility used to query and display the status of mounted filesystems in the active system."],
          [" ", "A space character used to separate the command name from its directory argument."],
          ["/mnt/boot", "The target directory path being queried to confirm that your EFI or boot partition is mounted there."]
        ],
        expected: "For the simple UEFI systemd-boot or GRUB UEFI path, a row appears for /mnt/boot and the source is the mapped EFI partition with a FAT/vfat filesystem.",
        fails: "If using UEFI and no row appears, create /mnt/boot and mount the EFI partition there before pacstrap. If using a simple BIOS path with no separate boot partition, this check may correctly show nothing."
      },
      {
        label: "Confirm active swap when swap partition is selected",
        sources: sourceRefs("installGuide", "partitioning"),
        command: "swapon --show",
        purpose: "Shows active swap devices. This matters before genfstab because genfstab detects active swap and writes it into fstab.",
        words: [
          ["swapon", "Swap On. The command used to enable devices or files for paging/virtual memory swap space."],
          [" ", "A space character used to separate the command name from its option flag."],
          ["--show", "The option flag that instructs swapon to print a summary table of currently active swap devices/files to the terminal instead of enabling a new swap area."]
        ],
        expected: "If Swap strategy is swap partition, the mapped swap partition appears. If Swap strategy is no swap or swap file later, empty output is expected.",
        fails: "If swap partition strategy is selected and nothing appears, run mkswap and swapon on the exact mapped swap partition before genfstab. Do not activate swap on root or EFI partitions."
      },
      {
        label: "Inspect network interfaces before package install",
        sources: sourceRefs("networkConfig"),
        command: "ip link",
        purpose: "Shows network interfaces before pacstrap tries to download packages. This confirms whether Ethernet, Wi-Fi, loopback, or other interfaces are visible.",
        words: [
          ["ip", "A powerful utility used to show and configure network interfaces, routing tables, and policy routing."],
          [" ", "A space character used to separate the command name from the object argument."],
          ["link", "The object argument that tells the ip command to manage or display network interface link states (like physical Ethernet or Wi-Fi cards)."],
          ["lo", "Loopback interface for the machine itself; this does not prove internet access."],
          ["en...", "Common prefix for Ethernet-style interface names."],
          ["wl...", "Common prefix for Wi-Fi-style interface names."]
        ],
        expected: "The selected network path has a real interface. Ethernet paths usually show an en... interface; Wi-Fi paths usually show a wl... interface after wireless hardware is detected.",
        fails: "If only lo appears, the network device may be missing, blocked, unsupported, or not detected. Fix interface detection before pacstrap."
      },
      {
        label: "Test raw IP connectivity before package install",
        sources: sourceRefs("networkConfig"),
        command: "ping -c 3 1.1.1.1",
        purpose: "Tests whether packets can reach a public IP address without DNS. This separates basic connectivity and routing from name lookup.",
        words: [
          ["ping", "A utility that sends ICMP Echo Request packets to network hosts to test reachability and round-trip delay."],
          [" ", "A space character used to separate the command name from its option flag."],
          ["-c 3", "The packet count option flag that tells ping to send exactly three packets and then stop, preventing the command from running infinitely."],
          [" ", "A space character used to separate the option flag from the target IP address."],
          ["1.1.1.1", "A numeric public IP address, so this test does not need DNS."]
        ],
        expected: "Replies appear with time values and the summary shows received packets.",
        fails: "If this fails, fix link, Wi-Fi association, DHCP/IP address, default route, or upstream network before investigating DNS."
      },
      {
        label: "Test DNS and reachability before package install",
        sources: sourceRefs("networkConfig", "dns"),
        command: "ping -c 3 archlinux.org",
        purpose: "Tests DNS name resolution plus network reachability. This should work before pacstrap or pacman package installs.",
        words: [
          ["ping", "A utility that sends ICMP Echo Request packets to network hosts to test reachability and round-trip delay."],
          [" ", "A space character used to separate the command name from its option flag."],
          ["-c 3", "The packet count option flag that tells ping to send exactly three packets and then stop."],
          [" ", "A space character used to separate the option flag from the domain name argument."],
          ["archlinux.org", "The target domain name being pinged. The system resolver must translate this name into an IP address using DNS before packets can be sent."]
        ],
        expected: "The name resolves and replies arrive. This proves DNS and connectivity are both working for a normal domain test.",
        fails: "If raw IP ping worked but this says name resolution failed, focus on DNS. If the name resolves but replies fail, focus on routing, firewall, or upstream network conditions."
      },
      {
        label: "Query DNS directly before package install",
        sources: sourceRefs("dns"),
        command: "resolvectl query archlinux.org",
        purpose: "Asks the system resolver to look up archlinux.org and shows DNS-specific details without relying on ping output alone.",
        words: [
          ["resolvectl", "systemd command-line tool used to resolve domain names, IP addresses, and DNS resource records."],
          [" ", "A space character used to separate the utility name from the command argument."],
          ["query", "The command argument that instructs resolvectl to perform a name resolution lookup."],
          [" ", "A space character used to separate the query command from the domain name argument."],
          ["archlinux.org", "The domain name query being looked up in the DNS namespace."]
        ],
        expected: "One or more IP addresses are returned for archlinux.org.",
        fails: "If this fails while raw IP ping works, DNS servers or resolver configuration are the likely problem. Do not retry package installs until DNS is fixed."
      },
      {
        label: "Install the base packages",
        sources: sourceRefs("installGuide", "pacstrapMan", "pacman", "networkManagerPackage"),
        command: "pacstrap -K /mnt base linux linux-firmware nano networkmanager",
        purpose: "Downloads and installs the minimum packages needed for a bootable Arch system plus a text editor and networking service.",
        words: [
          ["pacstrap", "An Arch Linux bootstrapping script that installs packages into a mounted target filesystem directory."],
          [" ", "A space character used to separate the tool name from the keyring option flag."],
          ["-K", "The keyring copy option flag. This tells pacstrap to initialize a fresh pacman keyring on the target system to verify package signatures."],
          [" ", "A space character used to separate the configuration flags from the target mount path."],
          ["/mnt", "The target installation directory. This is the mount point of your new root filesystem."],
          [" ", "A space character used to separate the mount directory from the package list."],
          ["base", "The core metapackage containing essential userspace tools for a minimal Arch installation."],
          [" ", "A space character used to separate base from linux."],
          ["linux", "The package containing the Linux kernel image and kernel modules."],
          [" ", "A space character used to separate linux from linux-firmware."],
          ["linux-firmware", "The package containing physical device firmware files required by various hardware components."],
          [" ", "A space character used to separate linux-firmware from nano."],
          ["nano", "A simple, user-friendly terminal text editor used to edit system configuration files."],
          [" ", "A space character used to separate nano from networkmanager."],
          ["networkmanager", "A comprehensive network configuration and management daemon that automatically handles wired and wireless connections."]
        ],
        expected: "Package download and install progress, ending without errors.",
        fails: "If downloads fail, test ping and DNS. If keys fail, check the system clock and pacman keyring."
      },
      {
        label: "Generate the filesystem table",
        sources: sourceRefs("installGuide", "genfstabMan"),
        command: "genfstab -U /mnt >> /mnt/etc/fstab",
        purpose: "Writes mount instructions so the installed system knows which partitions to mount on boot.",
        words: [
          ["genfstab", "A helper script that generates /etc/fstab-compatible entries by scanning the active mounts under a target directory."],
          [" ", "A space character used to separate the utility name from its options flag."],
          ["-U", "The UUID option flag that forces genfstab to define filesystems by their unique partition UUIDs rather than unstable block device paths (like /dev/sda1)."],
          [" ", "A space character used to separate the options flag from the target directory path."],
          ["/mnt", "The directory root containing the mounted filesystems to scan."],
          [" ", "A space character used to separate the target path from the output redirection operator."],
          [">>", "The standard shell append redirect operator. This appends the program's output to the specified file without overwriting existing contents."],
          [" ", "A space character used to separate the redirect operator from the destination file path."],
          ["/mnt/etc/fstab", "The destination fstab configuration file path inside the new system."]
        ],
        expected: "Usually no output. The file should contain entries for root and boot partitions.",
        fails: "If the file is empty, the partitions may not be mounted. Run lsblk and mount the needed partitions."
      },
      {
        label: "Inspect generated fstab before chroot",
        sources: sourceRefs("installGuide", "genfstabMan"),
        command: "cat /mnt/etc/fstab",
        purpose: "Displays the generated fstab before entering the new system. This is the moment to verify that the installed system will mount the correct filesystems at boot.",
        words: [
          ["cat", "Concatenate. A utility that reads files and prints their contents sequentially to standard output."],
          [" ", "A space character used to separate the command name from the file path argument."],
          ["/mnt/etc/fstab", "The fstab file inside the new installed system, not the live ISO's fstab."]
        ],
        expected: "A root entry for / exists. UEFI/simple boot paths should have a /boot entry. Swap appears only when swap partition strategy was selected and active before genfstab. UUID= values should appear because genfstab -U was used.",
        fails: "If / is missing, /boot is missing for a UEFI/simple boot path, swap appears unexpectedly, or the file names the wrong partition, stop. Fix mounts or swap state, then regenerate fstab before arch-chroot or reboot."
      },
      {
        label: "Check fstab mountpoint lines",
        sources: sourceRefs("genfstabMan", "fileSystems"),
        command: "grep -E '[[:space:]]/(boot)?[[:space:]]|[[:space:]]none[[:space:]]+swap[[:space:]]' /mnt/etc/fstab",
        purpose: "Filters fstab to the most important mountpoint lines: root, boot if present, and swap if present.",
        words: [
          ["grep", "Global Regular Expression Print. A command-line tool used to search files for lines matching a specified pattern."],
          [" ", "A space character used to separate the command name from the options flag."],
          ["-E", "The extended regular expressions option flag that enables advanced pattern symbols."],
          [" ", "A space character used to separate the options flag from the pattern argument."],
          ["'[[:space:]]/(boot)?[[:space:]]|[[:space:]]none[[:space:]]+swap[[:space:]]'", "The search pattern. This regular expression matches any line containing a mount point of / or /boot, or any line defining a swap mount."],
          [" ", "A space character used to separate the pattern argument from the target file path."],
          ["/mnt/etc/fstab", "The generated fstab file inside the mounted target system."]
        ],
        expected: "At minimum, a line for / appears. UEFI/simple boot paths should show /boot. Swap appears only for the selected active swap-partition path.",
        fails: "If grep shows nothing, the fstab may be empty or malformed. If it shows an unexpected swap or boot entry, inspect the full file and regenerate it after correcting mounts."
      },
      {
        label: "Enter the new system",
        sources: sourceRefs("installGuide", "archChrootMan"),
        command: "arch-chroot /mnt",
        purpose: "Changes into the installed system so configuration commands apply to it.",
        words: [
          ["arch-chroot", "An Arch Linux specific chroot script. It enters a target folder as the new root directory and automatically mounts virtual kernel filesystems (like /proc, /sys, /dev) to ensure commands run correctly inside the chroot."],
          [" ", "A space character used to separate the command name from the directory argument."],
          ["/mnt", "The new system's root directory."]
        ],
        expected: "The prompt changes. You are now operating inside the installed system.",
        fails: "If it cannot find /bin/bash or system files, pacstrap may not have completed correctly."
      }
    ],
    terms: ["pacstrap", "pacman", "fstab", "chroot", "nano"]
  },
  {
    title: "Configure System",
    summary: "Set time, language, hostname, users, networking, and the bootloader.",
    sources: sourceRefs("installGuide", "systemTime", "locale", "usersGroups", "sudo", "bootLoader", "systemdBoot", "grub", "networkManager"),
    blocks: [
      {
        type: "explain",
        title: "Configuration files are part of the system",
        text: "Linux stores many settings as plain text files. Editing them is not a hack; it is the normal way to configure a minimal Arch system."
      },
      {
        type: "explain",
        title: "Bootloader role",
        text: "The bootloader is what UEFI starts from the disk. Without it, the installed files may exist but the firmware will not know how to start Linux."
      }
    ],
    commands: [
      {
        label: "Set the time zone",
        sources: sourceRefs("installGuide", "systemTime"),
        command: "ln -sf /usr/share/zoneinfo/America/Phoenix /etc/localtime",
        purpose: "Links the system time zone file to the selected region.",
        words: [
          ["ln", "Link. A utility used to create links (shortcuts) between files in the filesystem."],
          [" ", "A space character used to separate the utility name from its options flag."],
          ["-s", "The symbolic option flag. This tells ln to create a soft symbolic link pointing to another file path rather than a hard link."],
          ["f", "The force option flag. This forces ln to overwrite any pre-existing file at the destination path without prompting for confirmation."],
          [" ", "A space character used to separate options from the source timezone file path."],
          ["/usr/share/zoneinfo/America/Phoenix", "The source timezone file path. This represents your selected geographical region and city."],
          [" ", "A space character used to separate the source timezone file from the destination path."],
          ["/etc/localtime", "The destination symbolic link path. The system reads this symlink during boot to determine local timezone offsets."]
        ],
        expected: "Usually no output.",
        fails: "If the time is wrong, fix time synchronization before running this."
      },
      {
        label: "Edit locale generation list",
        sources: sourceRefs("installGuide", "locale"),
        command: "nano /etc/locale.gen",
        purpose: "Opens the locale list so the learner can enable a language/encoding such as en_US.UTF-8 UTF-8.",
        words: [
          ["nano", "A simple, user-friendly terminal-based text editor."],
          [" ", "A space character used to separate the text editor name from its file path argument."],
          ["/etc/locale.gen", "The system locale generation configuration file path. This file contains commented-out (disabled) locale names that can be uncommented and generated."]
        ],
        expected: "A text editor opens. Remove # from the needed UTF-8 locale, save, and exit.",
        fails: "In nano, Ctrl+O writes the file, Enter confirms, and Ctrl+X exits."
      },
      {
        label: "Enable NetworkManager",
        sources: sourceRefs("installGuide", "networkManager", "systemctlMan", "networkManagerPackage"),
        command: "systemctl enable NetworkManager",
        purpose: "Makes NetworkManager start automatically on the installed system after reboot.",
        words: [
          ["systemctl", "systemd Control. The primary command-line tool used to manage systemd units, services, and system states."],
          [" ", "A space character used to separate the utility name from the command argument."],
          ["enable", "The command argument that instructs systemctl to create symlinks in systemd target directories, registering the service to start automatically during system boot."],
          [" ", "A space character used to separate the command argument from the target service name."],
          ["NetworkManager", "The target systemd service unit name. This is the network management daemon package installed during bootstrapping."]
        ],
        expected: "A message about creating a symlink.",
        fails: "If the unit does not exist, install networkmanager with pacman -S networkmanager."
      }
    ],
    terms: ["locale", "hostname", "bootloader", "sudo", "root", "network"]
  },
  {
    title: "First Boot",
    summary: "Exit the installer, reboot, log in, and make the new system usable.",
    sources: sourceRefs("installGuide", "generalRecommendations", "sudo", "pacman", "networkConfig", "dns"),
    blocks: [
      {
        type: "checkpoint",
        title: "Checkpoint",
        text: "The first successful boot usually lands at a login prompt or display manager, depending on what was installed."
      },
      {
        type: "explain",
        title: "Why sudo appears now",
        text: "Inside the ISO and chroot, many commands run as root. After first boot, the learner should use a normal account and use sudo only when administrator privileges are needed."
      }
    ],
    commands: [
      {
        label: "Leave chroot",
        sources: sourceRefs("installGuide"),
        command: "exit",
        purpose: "Returns from the installed system back to the live ISO shell.",
        words: [
          ["exit", "Closes the current interactive shell session, returning control to the parent shell process (which returns you from the chroot back to the live ISO environment)."]
        ],
        expected: "The prompt changes back to the ISO environment.",
        fails: "If nested shells were opened, exit may need to be typed more than once."
      },
      {
        label: "Reboot",
        sources: sourceRefs("installGuide"),
        command: "reboot",
        purpose: "Restarts the computer so it can boot from the installed system.",
        words: [
          ["reboot", "A command-line link to systemctl that requests systemd to safely terminate active processes, unmount filesystems, and perform a hardware system restart."]
        ],
        expected: "The machine restarts. Remove the USB when prompted or before it boots the ISO again.",
        fails: "If the ISO starts again, open the boot menu and choose the internal drive."
      },
      {
        label: "Update packages after login",
        sources: sourceRefs("pacman", "sudo", "networkConfig", "dns"),
        command: "sudo pacman -Syu",
        purpose: "Synchronizes package databases and upgrades installed packages.",
        words: [
          ["sudo", "Superuser Do. A privilege elevation utility that validates your password and runs the specified command with system administrator (root) privileges."],
          [" ", "A space character used to separate the elevation utility from its target command."],
          ["pacman", "Package Manager. The official package manager utility for Arch Linux."],
          [" ", "A space character used to separate the package manager from its option flags."],
          ["-Syu", "The synchronization, database refresh, and system upgrade option flags combined. -S tells pacman to sync/install from remote repositories, -y forces pacman to download fresh package databases from mirrors, and -u upgrades all out-of-date packages installed on the system."]
        ],
        expected: "Package database refresh and any available upgrades.",
        fails: "If DNS fails, check NetworkManager and resolv.conf. If permission is denied, confirm the user is in the wheel group and sudo is configured."
      }
    ],
    terms: ["sudo", "pacman", "root", "network", "DNS"]
  },
  {
    title: "Firefox",
    summary: "Install Firefox and verify that networking and DNS work in a graphical browser.",
    sources: sourceRefs("firefox", "pacman", "networkConfig", "dns"),
    blocks: [
      {
        type: "explain",
        title: "Browser versus network",
        text: "Firefox can only load websites if several layers work: the network interface has a connection, the system has an IP address and route, DNS can translate names, and the browser can reach the site."
      },
      {
        type: "explain",
        title: "DNS in detail",
        text: "Humans type names like archlinux.org. Computers connect to numeric IP addresses. DNS is the lookup service between those two. If DNS is broken, pinging 1.1.1.1 may work while pinging archlinux.org fails."
      }
    ],
    commands: [
      {
        label: "Install Firefox",
        sources: sourceRefs("firefox", "pacman"),
        command: "sudo pacman -S firefox",
        purpose: "Installs the Firefox browser package from Arch repositories.",
        words: [
          ["sudo", "Superuser Do. A privilege elevation utility that runs commands with root administrative privileges."],
          [" ", "A space character used to separate the elevation utility from its target command."],
          ["pacman", "Package Manager. The official package manager utility for Arch Linux."],
          [" ", "A space character used to separate the package manager from its options flag."],
          ["-S", "Sync. The command flag that downloads and installs packages from synchronized remote repositories."],
          [" ", "A space character used to separate the options flag from the package name argument."],
          ["firefox", "The package name of the Firefox web browser."]
        ],
        expected: "pacman asks for confirmation, downloads Firefox, and installs it.",
        fails: "If package downloads fail, test ping -c 3 1.1.1.1 and ping -c 3 archlinux.org to separate network problems from DNS problems."
      },
      {
        label: "Check DNS specifically",
        sources: sourceRefs("dns", "networkConfig"),
        command: "resolvectl query archlinux.org",
        purpose: "Asks the system resolver to look up the IP address for archlinux.org.",
        words: [
          ["resolvectl", "systemd command-line tool used to resolve domain names, IP addresses, and DNS resource records."],
          [" ", "A space character used to separate the utility name from the command argument."],
          ["query", "The command argument that instructs resolvectl to perform a name resolution lookup."],
          [" ", "A space character used to separate the command argument from the target domain name query."],
          ["archlinux.org", "The domain name query being looked up in the DNS namespace."]
        ],
        expected: "One or more IP addresses are returned.",
        fails: "If no DNS servers are configured, NetworkManager or systemd-resolved may need configuration."
      }
    ],
    terms: ["Firefox", "network", "DNS", "pacman", "sudo"]
  },
  {
    title: "Audio",
    summary: "Install PipeWire and WirePlumber, then test speakers and microphone.",
    sources: sourceRefs("pipewire", "wireplumber", "alsa", "pipewirePackage", "wireplumberPackage"),
    blocks: [
      {
        type: "explain",
        title: "PipeWire in detail",
        text: "Apps do not usually talk directly to speakers or microphones. They send audio streams to a media server. PipeWire is that server. It knows about devices, app streams, volume, Bluetooth audio, and screen/audio capture."
      },
      {
        type: "explain",
        title: "WirePlumber in detail",
        text: "PipeWire provides the plumbing, but WirePlumber makes policy decisions. It notices when a headset appears, chooses default devices, restores volume, and links app streams to outputs and inputs."
      }
    ],
    commands: [
      {
        label: "Install audio packages",
        sources: sourceRefs("pipewire", "wireplumber", "pipewirePackage", "wireplumberPackage", "pacman"),
        command: "sudo pacman -S pipewire pipewire-pulse wireplumber pavucontrol",
        purpose: "Installs the PipeWire audio server, PulseAudio compatibility, the WirePlumber session manager, and a volume control app.",
        words: [
          ["sudo", "Superuser Do. Runs pacman with administrative privileges."],
          [" ", "A space character used to separate the elevation utility from its target command."],
          ["pacman", "Package Manager. The official package manager utility for Arch Linux."],
          [" ", "A space character used to separate the package manager from its options flag."],
          ["-S", "Sync. The command flag that downloads and installs packages from synchronized remote repositories."],
          [" ", "A space character used to separate the options flag from the package list."],
          ["pipewire", "The package name of the PipeWire low-latency media router."],
          [" ", "A space character used to separate packages."],
          ["pipewire-pulse", "The package name of the PulseAudio emulation layer for PipeWire."],
          [" ", "A space character used to separate packages."],
          ["wireplumber", "The package name of the WirePlumber session manager."],
          [" ", "A space character used to separate packages."],
          ["pavucontrol", "PulseAudio Volume Control. The graphical mixer utility package."]
        ],
        expected: "Packages install successfully.",
        fails: "If there is a package conflict with pulseaudio, pacman may ask to replace it. On a PipeWire setup, replacing PulseAudio is usually expected."
      },
      {
        label: "Confirm audio packages are installed",
        sources: sourceRefs("pipewire", "wireplumber", "pipewirePackage", "wireplumberPackage", "pacman"),
        command: "pacman -Q pipewire pipewire-pulse wireplumber pavucontrol",
        purpose: "Verifies that the required PipeWire, PulseAudio compatibility, WirePlumber, and mixer packages are installed before troubleshooting audio behavior.",
        words: [
          ["pacman", "Package Manager. The official package manager utility for Arch Linux."],
          [" ", "A space character used to separate the utility name from its options flag."],
          ["-Q", "Query. The command flag that queries the local package database to check if specific packages are installed."],
          [" ", "A space character used to separate the option flag from the package list."],
          ["pipewire pipewire-pulse wireplumber pavucontrol", "The list of packages being queried: pipewire, pipewire-pulse, wireplumber, and pavucontrol."]
        ],
        expected: "One installed-package line appears for each package.",
        fails: "If a package is missing, install it before debugging services, devices, or volume controls."
      },
      {
        label: "Start user audio services",
        sources: sourceRefs("pipewire", "wireplumber", "systemctlMan"),
        command: "systemctl --user enable --now pipewire pipewire-pulse wireplumber",
        purpose: "Starts audio services for the current user and enables them for future logins.",
        words: [
          ["systemctl", "systemd Control. The systemd service management utility."],
          [" ", "A space character used to separate the utility name from the user session flag."],
          ["--user", "The user session flag. This tells systemctl to operate on systemd user services for the currently logged-in user rather than system-wide system services."],
          [" ", "A space character used to separate options flags."],
          ["enable", "The command argument that registers the services to start automatically during user session login."],
          [" ", "A space character used to separate parameters."],
          ["--now", "The immediate action option flag that starts the services immediately in the current user session."],
          [" ", "A space character used to separate options flags from the services list."],
          ["pipewire", "The target PipeWire user service unit."],
          [" ", "A space character used to separate services."],
          ["pipewire-pulse", "The target PipeWire-Pulse user service unit."],
          [" ", "A space character used to separate services."],
          ["wireplumber", "The target WirePlumber user service unit."]
        ],
        expected: "Usually no output if everything starts correctly.",
        fails: "If the user service manager is unavailable, log out and back in, then retry."
      },
      {
        label: "Confirm user audio services are active",
        sources: sourceRefs("pipewire", "wireplumber", "systemctlMan"),
        command: "systemctl --user is-active pipewire pipewire-pulse wireplumber",
        purpose: "Checks the three user audio services that must be running for common desktop audio.",
        words: [
          ["systemctl", "systemd Control. The systemd service management utility."],
          [" ", "A space character used to separate the utility name from the user session flag."],
          ["--user", "The user session flag that directs operations to the current user's systemd manager instance."],
          [" ", "A space character used to separate options flags."],
          ["is-active", "The query command argument that returns the runtime activation status of the user services."],
          [" ", "A space character used to separate the command argument from the user services list."],
          ["pipewire pipewire-pulse wireplumber", "The user services being checked: pipewire, pipewire-pulse, and wireplumber."]
        ],
        expected: "Each service prints active.",
        fails: "If any service is inactive, inspect it with systemctl --user status SERVICE and check package installation first."
      },
      {
        label: "Open the mixer",
        sources: sourceRefs("pipewire", "alsa"),
        command: "pavucontrol",
        purpose: "Opens a graphical app to choose output devices, input devices, and per-app volume.",
        words: [
          ["pavucontrol", "PulseAudio Volume Control. The executable launcher command that opens the graphical volume and device mixer."]
        ],
        expected: "A window opens with Output Devices, Input Devices, Playback, and Recording tabs.",
        fails: "If no window opens, confirm a graphical desktop is running. If devices are missing, check pactl info and systemctl --user status pipewire."
      }
    ],
    terms: ["PipeWire", "WirePlumber", "sudo", "pacman", "terminal"]
  }
];

function extendSection(title, patch) {
  const section = sections.find((item) => item.title === title);
  if (!section) return;
  const withBranch = (item) => patch.branch ? { ...item, branch: patch.branch } : item;
  section.blocks.push(...(patch.blocks || []).map(withBranch));
  section.commands.push(...(patch.commands || []).map(withBranch));
  section.terms = [...new Set([...section.terms, ...(patch.terms || [])])];
}

function insertSectionAfter(title, section) {
  const index = sections.findIndex((item) => item.title === title);
  if (index === -1) {
    sections.push(section);
    return;
  }
  sections.splice(index + 1, 0, section);
}

insertSectionAfter("Boot Into The ISO", {
  title: "Disk Naming",
  summary: "Learn what /dev/sda, /dev/sda1, /dev/nvme0n1, and /dev/nvme0n1p1 mean before disk setup.",
  sources: sourceRefs("installGuide", "partitioning", "persistentBlockDeviceNaming", "lsblkMan"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Understand Linux storage names well enough to avoid copying an example disk name onto the wrong device. This page teaches names only. It does not partition, format, erase, mount, or install anything."
    },
    {
      type: "explain",
      title: "/dev means device files",
      text: "Linux represents hardware and virtual hardware through files under /dev. The slash at the start means the path begins at the top of the Linux filesystem. The word dev is short for devices. A path like /dev/sda is not an ordinary document; it is a device file that points to a storage device."
    },
    {
      type: "explain",
      title: "Whole disk versus partition",
      text: "A whole disk is the entire storage device. A partition is one numbered region inside that disk. /dev/sda is a whole disk. /dev/sda1 is partition 1 inside /dev/sda. /dev/nvme0n1 is a whole NVMe disk. /dev/nvme0n1p1 is partition 1 inside /dev/nvme0n1."
    },
    {
      type: "explain",
      title: "NVMe-style names",
      text: "In /dev/nvme0n1, nvme means NVMe-style storage, 0 is Linux's current numbering for that NVMe controller/device, n1 means namespace 1, and the whole text names the whole disk. Partitions add p1, p2, p3, and so on. The p separates the disk name from the partition number."
    },
    {
      type: "explain",
      title: "SATA, USB, and external-style names",
      text: "Many SATA drives, USB drives, external SSDs, and virtual disks appear with sd-style names such as /dev/sda, /dev/sdb, and /dev/sdc. The letters a, b, and c are current ordering clues, not permanent identity. A USB drive that is /dev/sda on one boot could be /dev/sdb on another boot."
    },
    {
      type: "checkpoint",
      title: "Proof rule",
      text: "Do not trust a device name alone. Treat names as clues. Proof comes from matching multiple facts: NAME, SIZE, TYPE, MODEL, TRAN, SERIAL, and MOUNTPOINTS. If those facts do not make the target obvious, stop before disk setup."
    },
    {
      type: "warn",
      title: "Stop before damage",
      text: "If you cannot explain which row is the target whole disk and which rows are its partitions, do not run partitioning, formatting, or wipe commands. The safe next step is more discovery, not guessing."
    }
  ],
  commands: [
    {
      label: "List storage evidence before choosing a disk",
      sources: sourceRefs("lsblkMan", "persistentBlockDeviceNaming", "partitioning"),
      command: "lsblk -o NAME,SIZE,TYPE,MODEL,TRAN,SERIAL,MOUNTPOINTS",
      purpose: "Shows the evidence needed to identify disks and partitions without changing them.",
      words: [
        ["lsblk", "List block devices. A console utility that queries the Linux kernel to list all active storage drives and partition maps."],
        [" ", "A space character used to separate the utility name from the options flag."],
        ["-o", "The output columns option flag that tells lsblk to print only the specific columns listed next."],
        [" ", "A space character used to separate option flags from parameters."],
        ["NAME,SIZE,TYPE,MODEL,TRAN,SERIAL,MOUNTPOINTS", "A comma-separated list of output columns. NAME is the partition device name, SIZE is the storage capacity, TYPE designates drive vs partition, MODEL is the manufacturer hardware model name, TRAN is the transport protocol type, SERIAL is the hardware serial number, and MOUNTPOINTS is where the filesystem is attached."]
      ],
      expected: "A tree of disks and partitions. Whole disks should have TYPE disk. Partitions under them should have TYPE part. Existing OS partitions may show mountpoints or known filesystems in related commands.",
      fails: "If the output does not clearly identify the target by size, model, transport, serial, and mountpoints, stop. Do not choose by /dev/sda or /dev/nvme0n1 alone."
    }
  ],
  terms: ["block device", "/dev", "device name", "NVMe", "partition", "mountpoints", "transport", "serial"]
});

extendSection("Before You Start", {
  blocks: [
    {
      type: "explain",
      title: "Use the guide from a device that will not be erased",
      text: "The target computer may not have a browser during the ISO stage. A phone, tablet, second laptop, printed copy, or second monitor is safer because the walkthrough remains visible while the target machine is partitioned, rebooted, or temporarily offline."
    },
    {
      type: "checkpoint",
      title: "Minimum decisions before typing install commands",
      text: "Know whether the target drive can be erased, whether the machine boots in UEFI mode, whether Wi-Fi or Ethernet will be used, and whether the learner wants a simple single-root layout or a more advanced layout."
    }
  ],
  commands: [
    {
      label: "Show the current shell user",
      sources: sourceRefs("installGuide"),
      command: "whoami",
      purpose: "Confirms which user account is running commands in the live ISO. The Arch ISO normally starts as root.",
      words: [
        ["whoami", "Who Am I. A utility that queries the active system user session and prints the associated username to the terminal."]
      ],
      expected: "Usually root in the Arch live ISO.",
      fails: "If the command is not found, the environment is not the normal Arch ISO shell."
    },
    {
      label: "Read a command manual from inside the ISO",
      sources: sourceRefs("pacstrapMan"),
      command: "man pacstrap",
      purpose: "Opens the official local manual page for pacstrap so the learner can compare this walkthrough with the real command reference.",
      words: [
        ["man", "Manual. The standard system manual viewer program used to format and display reference documentation for commands and config files."],
        [" ", "A space character used to separate the utility name from the command/package argument."],
        ["pacstrap", "The target command name whose manual page is being requested."]
      ],
      expected: "A manual page with NAME, SYNOPSIS, DESCRIPTION, OPTIONS, and SEE ALSO sections.",
      fails: "Press q to exit the manual. If man is unavailable, continue using the linked Arch manual page."
    }
  ],
  terms: ["root", "package", "repository", "mirror"]
});

extendSection("Boot Into The ISO", {
  blocks: [
    {
      type: "explain",
      title: "Networking has layers",
      text: "A working browser needs several lower layers: the network device must be detected, the interface must connect, the system must receive an IP address, a default route must exist, and DNS must translate names into addresses."
    },
    {
      type: "explain",
      title: "Ethernet versus Wi-Fi in the ISO",
      text: "Ethernet often works automatically after the cable is connected. Wi-Fi usually needs an explicit connection step. The Arch ISO includes iwd and the iwctl tool for wireless setup."
    }
  ],
  commands: [
    {
      label: "Check system clock synchronization",
      sources: sourceRefs("installGuide", "systemTime"),
      command: "timedatectl",
      purpose: "Shows the system clock, time zone, and whether network time synchronization is active. Correct time helps package signatures validate correctly.",
      words: [
        ["timedatectl", "systemd tool for viewing and changing time settings."]
      ],
      expected: "A status display including Local time, Universal time, Time zone, and clock synchronization fields.",
      fails: "If the clock is very wrong, enable network time after networking works or set the time manually before package installation."
    },
    {
      label: "List network interfaces",
      sources: sourceRefs("networkConfig"),
      command: "ip link",
      purpose: "Shows network interfaces detected by Linux, including loopback, Ethernet, and Wi-Fi devices.",
      words: [
        ["ip", "Tool for viewing and changing network state."],
        ["link", "Subcommand that displays network interfaces at the link layer."]
      ],
      expected: "Entries like lo, enp3s0, wlan0, or wlp2s0. Names beginning with wl are often Wi-Fi; names beginning with en are often Ethernet.",
      fails: "If only lo appears, the hardware may need firmware or may not be detected by the ISO."
    },
    {
      label: "Open the Wi-Fi control shell",
      sources: sourceRefs("installGuide", "networkConfig"),
      command: "iwctl",
      purpose: "Opens the interactive iwd wireless control shell. After this command, the next Wi-Fi commands are typed at the iwctl prompt instead of the normal shell prompt.",
      words: [
        ["iwctl", "Interactive command tool for iwd wireless networking. It starts a separate prompt for controlling Wi-Fi devices in the Arch ISO."]
      ],
      expected: "The prompt changes to something like [iwd]#. That prompt means iwctl is waiting for iwd-specific commands such as device list and station wlan0 scan.",
      fails: "If iwctl is not found or cannot connect to iwd, verify the ISO environment and wireless device support."
    },
    {
      label: "List Wi-Fi devices inside iwctl",
      sources: sourceRefs("installGuide", "networkConfig"),
      command: "device list",
      purpose: "Inside iwctl, lists wireless devices that iwd can control.",
      words: [
        ["device", "iwctl object category for wireless adapters. In this command, device means the Wi-Fi hardware iwd can see."],
        ["list", "Action that prints the available Wi-Fi devices."]
      ],
      expected: "A table with a device name such as wlan0 or wlp2s0.",
      fails: "If no device appears, the Wi-Fi adapter may need firmware, may be disabled in firmware settings, or may not be supported by the live ISO."
    },
    {
      label: "Scan for Wi-Fi networks",
      sources: sourceRefs("installGuide", "networkConfig"),
      command: "station wlan0 scan",
      purpose: "Asks the Wi-Fi device to scan for nearby networks. Replace wlan0 with the device name shown by device list.",
      words: [
        ["station", "iwctl object category for Wi-Fi client operations. A station is the computer's Wi-Fi adapter acting as a client."],
        ["wlan0", "Example Wi-Fi device name. Replace it if device list shows a different name such as wlp2s0."],
        ["scan", "Action that tells the chosen Wi-Fi device to search for nearby wireless networks."]
      ],
      expected: "Usually no output. The scan results are cached for the next command.",
      fails: "If the device name is wrong, use the exact name from device list."
    },
    {
      label: "Show Wi-Fi networks",
      sources: sourceRefs("installGuide", "networkConfig"),
      command: "station wlan0 get-networks",
      purpose: "Displays nearby Wi-Fi network names after scanning.",
      words: [
        ["station", "iwctl object category for Wi-Fi client operations."],
        ["wlan0", "Example Wi-Fi device name. Replace it with the exact device name from device list if yours is different."],
        ["get-networks", "Action that prints networks found by the last scan."]
      ],
      expected: "A table of visible networks. The Network name column is the SSID you connect to. The Security column shows whether the network is open or protected. The Signal column shows rough signal strength.",
      fails: "If the list is empty, move closer to the router or rescan."
    },
    {
      label: "Connect to Wi-Fi",
      sources: sourceRefs("installGuide", "networkConfig"),
      command: "station wlan0 connect \"YourWiFi\"",
      purpose: "Connects to a Wi-Fi network. Replace wlan0 with the real Wi-Fi device and replace YourWiFi with the exact SSID from get-networks.",
      words: [
        ["station", "iwctl object category for Wi-Fi client operations."],
        ["wlan0", "Example Wi-Fi device name. Replace it with the exact device name from device list if yours is different."],
        ["connect", "Action that starts a connection to the named Wi-Fi network."],
        ["\"YourWiFi\"", "Placeholder SSID in double quotes. Replace YourWiFi with the real network name. Keep the quotes, especially when the Wi-Fi name contains spaces."]
      ],
      expected: "If the network is protected, iwctl asks for a passphrase. After success, the prompt returns without an error.",
      fails: "If authentication fails, retype the passphrase carefully. If DHCP fails afterward, check ip addr and ping tests."
    },
    {
      label: "Leave the Wi-Fi control shell",
      sources: sourceRefs("installGuide", "networkConfig"),
      command: "exit",
      purpose: "Leaves the interactive iwctl shell and returns to the normal shell prompt so ordinary Linux commands can be typed again.",
      words: [
        ["exit", "Command that closes the current interactive shell or prompt. Here it leaves iwctl, not the whole Arch ISO."]
      ],
      expected: "The prompt changes back from [iwd]# to the normal root shell prompt.",
      fails: "If the prompt still says [iwd]#, type exit again or press Ctrl+D to leave the iwctl prompt."
    },
    {
      label: "Test DNS and internet after Wi-Fi",
      sources: sourceRefs("networkConfig", "dns"),
      command: "ping -c 3 archlinux.org",
      purpose: "Tests that the machine can resolve a domain name with DNS and reach the internet after the Wi-Fi connection.",
      words: [
        ["ping", "Sends small test packets and waits for replies."],
        ["-c", "Option that limits how many ping attempts run."],
        ["3", "The count used by -c, so the test stops after three attempts instead of running forever."],
        ["archlinux.org", "Domain name used for the test. Because this is a name, not a raw IP address, success proves DNS and network reachability together."]
      ],
      expected: "Three reply lines appear, followed by a summary with 0% packet loss or another low packet-loss number.",
      fails: "If the name cannot be resolved, DNS is the likely problem. If DNS resolves but replies fail, the Wi-Fi connection, route, captive portal, router, or upstream internet may be the problem."
    }
  ],
  terms: ["iwctl", "IP address", "route", "firmware", "systemd"]
});

extendSection("Disk Setup", {
  blocks: [
    {
      type: "explain",
      title: "Device names are not promises",
      text: "A disk might appear as /dev/nvme0n1, /dev/sda, /dev/vda, or another name. Partitions add suffixes such as p1 or 1. The guide must teach the learner to identify by size, model, and mountpoints, not by copying an example blindly."
    },
    {
      type: "warn",
      title: "Example layout, not a universal layout",
      text: "The commands here use a common UEFI example: an EFI System Partition and one Linux root partition, optionally with swap. The learner must replace every /dev/nvme0n1... path with their actual target drive and partition names."
    },
    {
      type: "checkpoint",
      title: "Partition only when the decision says partition",
      text: "Partitioning is needed when the target disk is being erased or when the disk lacks the required layout. Reusing existing partitions can avoid rewriting the partition table, but formatting a reused partition still erases that partition's old filesystem. If disk identity, partition purpose, or preservation goals are unclear, stop and back up before continuing."
    }
  ],
  commands: [
    {
      label: "Show detailed disk names and models",
      sources: sourceRefs("installGuide", "partitioning"),
      command: "lsblk -o NAME,SIZE,TYPE,MODEL,MOUNTPOINTS",
      purpose: "Prints a more useful disk table for choosing the correct target drive.",
      words: [
        ["lsblk", "List block devices. A console tool that queries the Linux kernel to list all connected storage devices (like NVMe SSDs, SATA SSDs, HDDs, and USB keys) and their active partition maps."],
        [" ", "A space character used to separate the command name from its options flag."],
        ["-o", "The output options flag that tells lsblk to display only the specific columns listed next."],
        [" ", "A space character used to separate the options flag from the column argument list."],
        ["NAME,SIZE,TYPE,MODEL,MOUNTPOINTS", "A comma-separated list of output columns. NAME is the partition device name, SIZE is the disk/partition space capacity, TYPE designates drive vs partition, MODEL is the manufacturer hardware model name, and MOUNTPOINTS shows active system mount paths."]
      ],
      expected: "A table where the USB installer and internal disk can usually be distinguished by size and model.",
      fails: "If the output is confusing, stop before partitioning. Removing unrelated external drives can reduce risk."
    },
    {
      label: "Inspect partition tables",
      sources: sourceRefs("installGuide", "partitioning"),
      command: "fdisk -l",
      purpose: "Shows partition tables for detected disks. This helps confirm whether a disk already has partitions and what their sizes are.",
      words: [
        ["fdisk", "A standard partition table manipulator utility that interacts with partition table structures on block devices."],
        [" ", "A space character used to separate the command name from its options flag."],
        ["-l", "The list options flag that tells fdisk to print partition layouts of all connected storage drives and exit, rather than starting an interactive shell."]
      ],
      expected: "Detailed information for each disk and its partitions.",
      fails: "If permission is denied outside the ISO, use sudo. In the ISO, root should already have permission."
    },
    {
      label: "Open a partition editor for the target disk",
      sources: sourceRefs("installGuide", "partitioning", "efiSystemPartition"),
      command: "cfdisk /dev/nvme0n1",
      purpose: "Opens an interactive partition editor for the selected disk. This is where partitions can be created or deleted.",
      words: [
        ["cfdisk", "An easy-to-use, interactive text-user-interface (TUI) partition editor used to create, resize, and delete partitions on a drive."],
        [" ", "A space character used to separate the command name from its target disk argument."],
        ["/dev/nvme0n1", "The whole-disk block device path to edit. Always specify a whole disk (such as /dev/sda or /dev/nvme0n1) here, never an individual partition (like p1 or p2)."]
      ],
      expected: "An interactive partition table screen. For UEFI, a typical simple layout has an EFI System Partition and a Linux filesystem partition.",
      fails: "If the wrong disk opens, quit without writing. Do not choose Write until the layout and target disk are confirmed."
    },
    {
      label: "Format the EFI System Partition",
      sources: sourceRefs("installGuide", "efiSystemPartition", "fileSystems"),
      command: "mkfs.fat -F 32 /dev/nvme0n1p1",
      purpose: "Creates a FAT32 filesystem on the EFI System Partition so UEFI firmware can read bootloader files.",
      words: [
        ["mkfs.fat", "Make FAT filesystem. The program that formats the target partition with a File Allocation Table filesystem design."],
        [" ", "A space character used to separate the formatting utility from its option flag."],
        ["-F 32", "The file allocation table type flag that forces the filesystem layout to be formatted as FAT32, which is required by the UEFI specification for bootloaders."],
        [" ", "A space character used to separate the configuration flags from the target partition path."],
        ["/dev/nvme0n1p1", "The target block device path for the partition being formatted. This must represent your designated EFI System Partition."]
      ],
      expected: "A short message from mkfs.fat, usually ending without errors.",
      fails: "If the partition is not the EFI partition, stop. Formatting the wrong partition erases its contents."
    },
    {
      label: "Create swap space on a swap partition",
      sources: sourceRefs("installGuide", "partitioning"),
      command: "mkswap /dev/nvme0n1p3",
      purpose: "Initializes a partition for swap use. This is optional and only applies if the learner created a swap partition.",
      words: [
        ["mkswap", "Make Swap. The utility that sets up a Linux swap signature and header details on a target block device, preparing it for virtual memory use."],
        [" ", "A space character used to separate the utility name from its target partition path."],
        ["/dev/nvme0n1p3", "The target partition block device path being initialized as swap space."]
      ],
      expected: "Output showing the swapspace version, size, and UUID.",
      fails: "Do not run this on the root or EFI partition. If there is no swap partition, skip this command."
    },
    {
      label: "Enable swap for the live install session",
      sources: sourceRefs("installGuide"),
      command: "swapon /dev/nvme0n1p3",
      purpose: "Activates the swap partition now so the installer can use it and genfstab can detect it.",
      words: [
        ["swapon", "Swap On. The command that enables a swap device, adding it to the active kernel virtual memory pool for paging."],
        [" ", "A space character used to separate the command name from its target swap device path."],
        ["/dev/nvme0n1p3", "The target swap partition block device path being enabled."]
      ],
      expected: "Usually no output. swapon --show should list the swap device.",
      fails: "If swapon says the device is invalid, mkswap may not have been run or the wrong partition was chosen."
    },
    {
      label: "Create the boot mount directory",
      sources: sourceRefs("installGuide", "efiSystemPartition"),
      command: "mkdir -p /mnt/boot",
      purpose: "Creates the directory where the EFI System Partition will be mounted inside the new system.",
      words: [
        ["mkdir", "Make Directory. The standard utility used to create folders inside a filesystem tree."],
        [" ", "A space character used to separate the utility name from its option flag."],
        ["-p", "The parents flag. This ensures parent folders (like /mnt) are created if missing, and prevents throwing an error if the directory already exists."],
        [" ", "A space character used to separate the options flag from the target directory path."],
        ["/mnt/boot", "The absolute path of the target directory being created inside the mounted root environment."]
      ],
      expected: "Usually no output.",
      fails: "If /mnt does not exist or root is not mounted, mount the root partition first."
    },
    {
      label: "Mount the EFI System Partition",
      sources: sourceRefs("installGuide", "efiSystemPartition"),
      command: "mount /dev/nvme0n1p1 /mnt/boot",
      purpose: "Attaches the EFI System Partition at /mnt/boot so bootloader files are installed where UEFI can find them.",
      words: [
        ["mount", "A command that attaches the filesystem of a physical disk partition to a specific directory in the active Linux file tree."],
        [" ", "A space character used to separate the mount command from the source device path."],
        ["/dev/nvme0n1p1", "The source partition path containing the EFI System Partition to mount."],
        [" ", "A space character used to separate the source device path from the destination directory path."],
        ["/mnt/boot", "The target mount point directory inside the mounted root environment where bootloader files will be placed."]
      ],
      expected: "Usually no output. lsblk should show /mnt/boot for the EFI partition.",
      fails: "If the filesystem type is wrong, confirm the partition was formatted FAT32."
    }
  ],
  terms: ["UUID", "ESP", "swap", "mount point"]
});

extendSection("Install Base System", {
  blocks: [
    {
      type: "explain",
      title: "What pacstrap officially does",
      text: "The pacstrap manual describes it as a tool for creating a new system installation from scratch by installing packages into a specified root directory after setting up basic mountpoints. In this walkthrough, that root directory is /mnt."
    },
    {
      type: "checkpoint",
      title: "Mount layout must be proven before pacstrap",
      text: "pacstrap installs into whatever filesystem is mounted at /mnt. Before running it, confirm that /mnt is the intended root partition, /mnt/boot is the intended boot or EFI partition when the selected path uses one, and swap is active only when the swap-partition path was selected."
    },
    {
      type: "checkpoint",
      title: "Network and DNS must both work before package downloads",
      text: "Package installation needs more than a visible network device. Raw IP connectivity proves packets can reach the internet without DNS. A domain test proves DNS can translate names such as archlinux.org. If IP works but DNS fails, fix DNS before pacstrap or pacman."
    },
    {
      type: "explain",
      title: "What genfstab officially does",
      text: "The genfstab manual describes it as generating fstab-compatible output by autodetecting mounts under a given mountpoint. That is why the root, boot, and swap mounts must be correct before running it."
    },
    {
      type: "checkpoint",
      title: "fstab must match the intended layout",
      text: "Before arch-chroot or reboot, inspect /mnt/etc/fstab. Root should mount as /, the boot or EFI filesystem should mount as /boot when the selected path uses one, and swap should appear only when the swap-partition path was selected and active before genfstab."
    },
    {
      type: "explain",
      title: "What arch-chroot officially adds",
      text: "The arch-chroot manual explains that it wraps chroot while making important filesystems such as /dev and /proc available and exposing resolver configuration. That is why it is preferred over a plain chroot during Arch installation."
    }
  ],
  commands: [
    {
      label: "Install sudo after entering chroot if missing",
      sources: sourceRefs("sudo", "pacman"),
      command: "pacman -S sudo",
      purpose: "Installs sudo inside the new system so a normal user can later perform administrator tasks.",
      words: [
        ["pacman", "Arch package manager."],
        ["-S", "Install packages from synchronized repositories."],
        ["sudo", "Package that provides the sudo command."]
      ],
      expected: "pacman resolves the package, asks for confirmation, and installs sudo.",
      fails: "If networking fails inside chroot, arch-chroot should normally expose resolver configuration, but DNS and network connectivity should still be checked from the ISO."
    }
  ],
  terms: ["kernel", "firmware", "initramfs", "UUID"]
});

extendSection("Configure System", {
  blocks: [
    {
      type: "warn",
      title: "Bootloader choice must match boot mode",
      text: "A UEFI install and a legacy BIOS install do not use the same exact bootloader steps. This app should first teach the common UEFI path, then clearly branch for GRUB/BIOS later instead of mixing them together."
    },
    {
      type: "explain",
      title: "Users and privilege model",
      text: "The root account is powerful but should not be the everyday account. A normal user is created for daily use, then added to a group that sudo can authorize for administrator commands."
    }
  ],
  commands: [
    {
      label: "Generate /etc/adjtime",
      sources: sourceRefs("installGuide", "systemTime"),
      command: "hwclock --systohc",
      purpose: "Writes the current system clock value to the hardware clock configuration.",
      words: [
        ["hwclock", "Hardware Clock. A utility used to query and configure the hardware real-time clock (RTC) on the motherboard."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["--systohc", "System to Hardware Clock. The option flag that reads the current system clock time (maintained by the Linux kernel) and writes it into the hardware real-time clock."]
      ],
      expected: "Usually no output.",
      fails: "If the time is wrong, fix time synchronization before running this."
    },
    {
      label: "Generate enabled locales",
      sources: sourceRefs("installGuide", "locale"),
      command: "locale-gen",
      purpose: "Generates locale data for uncommented entries in /etc/locale.gen.",
      words: [
        ["locale-gen", "Locale Generation. A script that compiles raw locale definition files into binary locale files based on the uncommented entries in /etc/locale.gen."]
      ],
      expected: "Lines showing selected locales being generated.",
      fails: "If no locale is generated, reopen /etc/locale.gen and uncomment a UTF-8 locale such as en_US.UTF-8 UTF-8."
    },
    {
      label: "Set system language",
      sources: sourceRefs("installGuide", "locale"),
      command: "echo \"LANG=en_US.UTF-8\" > /etc/locale.conf",
      purpose: "Creates the locale configuration file for the installed system.",
      words: [
        ["echo", "A built-in shell command that prints the specified text argument to standard output."],
        [" ", "A space character used to separate the echo command from its text argument."],
        ["\"LANG=en_US.UTF-8\"", "The locale environment variable definition. LANG sets the default system language, country formatting, and character encoding (UTF-8)."],
        [" ", "A space character used to separate the text argument from the redirect operator."],
        [">", "The standard shell overwrite redirection operator. This writes the command output to the target file, completely replacing any existing file contents."],
        [" ", "A space character used to separate the redirect operator from the file path."],
        ["/etc/locale.conf", "The destination locale configuration file path. The system reads this file during boot to configure environment language variables."]
      ],
      expected: "Usually no output. cat /etc/locale.conf should show LANG=en_US.UTF-8.",
      fails: "If the locale was not generated first, programs may warn that the locale is unavailable."
    },
    {
      label: "Verify time zone link",
      sources: sourceRefs("installGuide", "systemTime"),
      command: "readlink /etc/localtime",
      purpose: "Confirms that /etc/localtime points to the selected time zone file.",
      words: [
        ["readlink", "A utility that prints the absolute file path target pointed to by a symbolic link."],
        [" ", "A space character used to separate the utility name from its path argument."],
        ["/etc/localtime", "The system local timezone symlink path being inspected."]
      ],
      expected: "Output points into /usr/share/zoneinfo, such as /usr/share/zoneinfo/America/Phoenix.",
      fails: "If nothing prints or the target is wrong, rerun the ln -sf command with the correct time zone path."
    },
    {
      label: "Verify generated locale selection",
      sources: sourceRefs("installGuide", "locale"),
      command: "grep -v '^#' /etc/locale.gen",
      purpose: "Shows uncommented locale entries so the learner can confirm a UTF-8 locale was selected before locale-gen.",
      words: [
        ["grep", "Global Regular Expression Print. A command-line utility used to search files for lines matching a specified pattern."],
        [" ", "A space character used to separate the command name from the options flag."],
        ["-v", "The invert match option flag. This tells grep to display only the lines that do NOT match the search pattern."],
        [" ", "A space character used to separate the options flag from the pattern argument."],
        ["'^#'", "The regular expression search pattern. ^ matches the start of a line, and # matches the comment character. This filters out all commented lines."],
        [" ", "A space character used to separate the pattern argument from the target file path."],
        ["/etc/locale.gen", "The locale list file path being searched."]
      ],
      expected: "At least one uncommented UTF-8 locale appears, such as en_US.UTF-8 UTF-8.",
      fails: "If nothing useful appears, reopen /etc/locale.gen and uncomment the intended UTF-8 locale."
    },
    {
      label: "Verify system language file",
      sources: sourceRefs("installGuide", "locale"),
      command: "cat /etc/locale.conf",
      purpose: "Displays the installed system's default language and character encoding setting.",
      words: [
        ["cat", "Concatenate. A utility that reads one or more files and prints their contents sequentially to standard output."],
        [" ", "A space character used to separate the command name from the file path argument."],
        ["/etc/locale.conf", "The locale configuration file path being inspected."]
      ],
      expected: "Output includes LANG=en_US.UTF-8 or the locale intentionally chosen for this system.",
      fails: "If the file is missing or has a locale that was not generated, create it again after locale-gen."
    },
    {
      label: "Set the hostname",
      sources: sourceRefs("installGuide"),
      command: "echo \"archbox\" > /etc/hostname",
      purpose: "Sets the computer's local network name. Replace archbox with the desired machine name.",
      words: [
        ["echo", "A built-in shell command that prints the specified text argument to standard output."],
        [" ", "A space character used to separate the echo command from its text argument."],
        ["\"archbox\"", "The chosen local network name for the computer. Replace this with your own hostname."],
        [" ", "A space character used to separate the text argument from the redirect operator."],
        [">", "The standard shell overwrite redirection operator."],
        [" ", "A space character used to separate the redirect operator from the file path."],
        ["/etc/hostname", "The system hostname file path. The kernel reads this file during boot to set the system's hostname."]
      ],
      expected: "Usually no output.",
      fails: "Use a simple hostname with letters, numbers, and hyphens. Avoid spaces."
    },
    {
      label: "Set the root password",
      sources: sourceRefs("installGuide", "usersGroups"),
      command: "passwd",
      purpose: "Sets the password for the root administrator account.",
      words: [
        ["passwd", "Password. The utility used to update a user's password authentication tokens. When run with no username, it changes the password of the currently logged-in user (which inside chroot is root)."]
      ],
      expected: "Prompts for a new password twice. Typed password characters are not shown.",
      fails: "If the two entries do not match, run passwd again."
    },
    {
      label: "Create a normal user",
      sources: sourceRefs("installGuide", "usersGroups"),
      command: "useradd -m -G wheel -s /bin/bash ethan",
      purpose: "Creates a normal user account, gives it a home directory, adds it to wheel, and sets bash as its shell. Replace ethan with the real username.",
      words: [
        ["useradd", "User Add. The utility used to create new user accounts and configure default group memberships and login shells."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-m", "The create home directory option flag. This automatically creates a home folder for the user (e.g. /home/username) and populates it with default shell templates."],
        [" ", "A space character used to separate options flags."],
        ["-G wheel", "The supplementary groups option flag. This adds the new user account to the supplementary group named wheel (commonly used to grant sudo administration privileges)."],
        [" ", "A space character used to separate options flags."],
        ["-s /bin/bash", "The login shell option flag. This sets /bin/bash as the default interactive shell when this user logs in."],
        [" ", "A space character used to separate the options flag from the username."],
        ["ethan", "The username of the new account being created. Replace this example with your desired login username."]
      ],
      expected: "Usually no output if the user is created.",
      fails: "If the username already exists, choose another or inspect /etc/passwd."
    },
    {
      label: "Set the normal user's password",
      sources: sourceRefs("installGuide", "usersGroups"),
      command: "passwd ethan",
      purpose: "Sets the password for the normal user account. Replace ethan with the real username.",
      words: [
        ["passwd", "Password. The utility used to update a user's password authentication tokens."],
        [" ", "A space character used to separate the utility name from the username."],
        ["ethan", "The username of the account whose password is being set."]
      ],
      expected: "Prompts for the password twice. No password characters are displayed.",
      fails: "If the user does not exist, run useradd first or check the username spelling."
    },
    {
      label: "Safely edit sudo permissions",
      sources: sourceRefs("sudo", "usersGroups"),
      command: "EDITOR=nano visudo",
      purpose: "Opens the sudoers file safely so the wheel group can be allowed to use sudo.",
      words: [
        ["EDITOR=nano", "An inline shell environment variable assignment. This tells visudo to temporarily use the nano text editor instead of the default editor (vi)."],
        [" ", "A space character used to separate the editor selection from the visudo utility name."],
        ["visudo", "A safety wrapper utility that edits the sudoers configuration file. Sudoers controls which users and groups can run commands as administrator. visudo locks the file to prevent concurrent editing and parses its syntax before saving to prevent lockouts."]
      ],
      expected: "nano opens the sudoers file. The learner should uncomment the wheel group sudo line if following that policy.",
      fails: "Do not edit sudoers with a plain editor. A syntax error can break sudo access."
    }
  ],
  terms: ["systemd", "service", "symlink", "wheel", "visudo", "ESP"]
});

extendSection("First Boot", {
  blocks: [
    {
      type: "explain",
      title: "First boot proves the disk install works",
      text: "The reboot tests several earlier choices at once: firmware mode, bootloader installation, kernel/initramfs availability, fstab correctness, and whether the root filesystem can be mounted."
    }
  ],
  commands: [
    {
      label: "Unmount all filesystems under /mnt",
      sources: sourceRefs("installGuide"),
      command: "umount -R /mnt",
      purpose: "Recursively unmounts the target system before rebooting.",
      words: [
        ["umount", "Unmount. The utility that detaches a mounted filesystem from the system directory tree."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-R", "Recursive. The option flag that recursively unmounts the target folder and all sub-mountpoints nested inside it (like /mnt/boot)."],
        [" ", "A space character used to separate option flags from the mount directory path."],
        ["/mnt", "The target root mount path to detach."]
      ],
      expected: "Usually no output.",
      fails: "If a target is busy, make sure you exited chroot and no process is using files under /mnt."
    },
    {
      label: "Check the logged-in user",
      sources: sourceRefs("usersGroups", "sudo"),
      command: "whoami",
      purpose: "After first boot, confirms whether the learner logged in as the normal user instead of root.",
      words: [
        ["whoami", "Who Am I. A utility that queries the active system user session and prints the associated username to the terminal."]
      ],
      expected: "The normal username, not root, for daily use.",
      fails: "If logged in as root, log out and log in as the normal user after confirming that account exists."
    },
    {
      label: "Confirm NetworkManager is running",
      sources: sourceRefs("networkManager", "systemctlMan"),
      command: "systemctl status NetworkManager",
      purpose: "Shows whether NetworkManager is loaded, enabled, and currently active.",
      words: [
        ["systemctl", "systemd Control. The primary command-line tool used to manage systemd units, services, and system states."],
        [" ", "A space character used to separate the utility name from the command argument."],
        ["status", "The command argument that queries and prints detailed diagnostic logs and running states for the specified service unit."],
        [" ", "A space character used to separate the command argument from the target service name."],
        ["NetworkManager", "The target systemd service unit name being checked."]
      ],
      expected: "The service should show active (running).",
      fails: "If inactive, run sudo systemctl enable --now NetworkManager. If missing, install networkmanager."
    },
    {
      label: "Show IP addresses after first boot",
      sources: sourceRefs("networkConfig", "networkManager"),
      command: "ip addr",
      purpose: "Displays assigned IP addresses so the learner can tell whether the machine actually joined a network.",
      words: [
        ["ip", "A powerful utility used to show and configure network interfaces, routing tables, and policy routing."],
        [" ", "A space character used to separate the utility name from the object argument."],
        ["addr", "Address. The object argument that queries and displays IP addresses (IPv4 and IPv6) assigned to all network interfaces on the machine."]
      ],
      expected: "An Ethernet or Wi-Fi interface should have an inet address if connected.",
      fails: "If there is no inet address except 127.0.0.1 on lo, the system is not connected to a network."
    }
  ],
  terms: ["initramfs", "bootloader", "service", "IP address", "route"]
});

insertSectionAfter("First Boot", {
  title: "Graphical Desktop",
  summary: "Install one beginner desktop path: Xorg, Xfce, LightDM, terminal, browser, and audio controls.",
  sources: sourceRefs("xorg", "xfce", "lightdm", "displayManager", "xorgServerPackage", "xfce4Group", "lightdmPackage", "lightdmGtkGreeterPackage"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Move from a working console login to a graphical desktop where the learner can open a terminal, launch Firefox, adjust volume, and continue troubleshooting from a more familiar interface."
    },
    {
      type: "explain",
      title: "Why this path uses Xfce",
      text: "Xfce is a practical beginner default because it is lighter than many full desktop environments, has a conventional panel/menu/window layout, and is available as an official Arch package group.",
      desktop: "xfce"
    },
    {
      type: "explain",
      title: "Why this path uses Hyprland",
      text: "Hyprland is a modern dynamic tiling Wayland compositor that provides smooth animations, rounded corners, and a highly customizable workspace configuration. Unlike Xfce, it runs natively on Wayland without the X11 server overhead.",
      desktop: "hyprland"
    },
    {
      type: "explain",
      title: "Xorg, Xfce, and LightDM roles",
      text: "Xorg provides the graphical display server. Xfce provides the desktop session. LightDM provides the graphical login screen, and lightdm-gtk-greeter provides the visible login UI.",
      desktop: "xfce"
    },
    {
      type: "explain",
      title: "Hyprland compositor components",
      text: "Hyprland acts as the display server and window manager. Kitty is a fast, GPU-accelerated terminal emulator that acts as the default terminal (opened with Super+Q). XDG Desktop Portal Hyprland enables screen sharing, file dialogs, and desktop integration under Wayland.",
      desktop: "hyprland"
    },
    {
      type: "checkpoint",
      title: "Prerequisite checkpoint",
      text: "Before installing a desktop, the installed system should boot, the normal user should exist, NetworkManager should be running, and sudo should work for that user."
    }
  ],
  commands: [
    {
      label: "Confirm sudo works for the normal user",
      sources: sourceRefs("sudo", "usersGroups"),
      command: "sudo -v",
      purpose: "Prompts for the user's password and refreshes sudo credentials without running a separate administrator command.",
      words: [
        ["sudo", "Superuser Do. A privilege elevation utility that runs commands with root administrative privileges."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-v", "Validate. The option flag that updates the user's cached credentials, authenticating their sudo session for another period without running an actual command."]
      ],
      expected: "The command returns silently after the correct password.",
      fails: "If the user is not allowed to use sudo, revisit the wheel group and visudo steps before continuing."
    },
    {
      label: "Install Xfce desktop path",
      desktop: "xfce",
      sources: sourceRefs("xorg", "xfce", "lightdm", "xorgServerPackage", "xfce4Group", "lightdmPackage", "lightdmGtkGreeterPackage", "firefox", "pipewire", "wireplumber", "pacman"),
      command: "sudo pacman -S xorg-server xfce4 lightdm lightdm-gtk-greeter firefox pipewire pipewire-pulse wireplumber pavucontrol",
      purpose: "Installs the graphical display server, Xfce desktop group, graphical login manager, browser, PipeWire audio stack, and a volume-control tool.",
      words: [
        ["sudo", "Superuser Do. Runs pacman with administrative privileges."],
        [" ", "A space character used to separate the elevation utility from its target command."],
        ["pacman", "Package Manager. The official package manager utility for Arch Linux."],
        [" ", "A space character used to separate the package manager from its options flag."],
        ["-S", "Sync. The command flag that downloads and installs packages from synchronized remote repositories."],
        [" ", "A space character used to separate option flags from the package list."],
        ["xorg-server", "The package name of the Xorg display server daemon."],
        [" ", "A space character used to separate packages in the list."],
        ["xfce4", "The package group name containing core elements of the Xfce4 desktop environment."],
        [" ", "A space character used to separate packages."],
        ["lightdm", "The Light Display Manager service daemon package."],
        [" ", "A space character used to separate packages."],
        ["lightdm-gtk-greeter", "The GTK+ login screen template package for LightDM."],
        [" ", "A space character used to separate packages."],
        ["firefox", "The Firefox web browser package."],
        [" ", "A space character used to separate packages."],
        ["pipewire", "The core PipeWire media server package."],
        [" ", "A space character used to separate packages."],
        ["pipewire-pulse", "The PulseAudio emulation layer package for PipeWire."],
        [" ", "A space character used to separate packages."],
        ["wireplumber", "The WirePlumber session manager daemon package for PipeWire."],
        [" ", "A space character used to separate packages."],
        ["pavucontrol", "PulseAudio Volume Control. The graphical mixer interface package."]
      ],
      expected: "pacman shows packages from the Xfce group and asks for confirmation. Accept the default group selection unless there is a specific reason not to.",
      fails: "If downloads fail, fix network/DNS first. If package conflicts appear, read the prompt carefully before accepting replacements."
    },
    {
      label: "Enable the graphical login screen",
      desktop: "xfce",
      sources: sourceRefs("lightdm", "displayManager", "systemctlMan"),
      command: "sudo systemctl enable lightdm",
      purpose: "Makes LightDM start automatically during boot so the user sees a graphical login screen.",
      words: [
        ["sudo", "Superuser Do. Runs systemctl with administrative privileges."],
        [" ", "A space character used to separate the elevation utility from its target command."],
        ["systemctl", "systemd Control. The systemd service management utility."],
        [" ", "A space character used to separate the utility name from the command argument."],
        ["enable", "The command argument that registers the target service unit to start automatically at boot."],
        [" ", "A space character used to separate the command argument from the target service name."],
        ["lightdm", "The target display manager service unit being enabled."]
      ],
      expected: "systemctl reports that it created a service symlink.",
      fails: "If the unit is not found, confirm the lightdm package installed successfully."
    },
    {
      label: "Start LightDM immediately",
      desktop: "xfce",
      sources: sourceRefs("lightdm", "displayManager", "systemctlMan"),
      command: "sudo systemctl start lightdm",
      purpose: "Starts the graphical login screen without waiting for another reboot.",
      words: [
        ["sudo", "Superuser Do. Runs systemctl with administrative privileges."],
        [" ", "A space character used to separate the elevation utility from its target command."],
        ["systemctl", "systemd Control. The systemd service management utility."],
        [" ", "A space character used to separate the utility name from the command argument."],
        ["start", "The command argument that starts the target service immediately in the active system session."],
        [" ", "A space character used to separate the command argument from the target service name."],
        ["lightdm", "The target display manager service unit being started."]
      ],
      expected: "The screen switches to a graphical login prompt.",
      fails: "If the screen goes black or returns to console, switch to another TTY with Ctrl+Alt+F2 and inspect sudo systemctl status lightdm."
    },
    {
      label: "Check LightDM status",
      desktop: "xfce",
      sources: sourceRefs("lightdm", "systemctlMan"),
      command: "systemctl status lightdm",
      purpose: "Shows whether the display manager is running or failed.",
      words: [
        ["systemctl", "systemd Control. The systemd service management utility."],
        [" ", "A space character used to separate the utility name from the command argument."],
        ["status", "The command argument that queries active diagnostic state and log entries for the service unit."],
        [" ", "A space character used to separate the command argument from the target service name."],
        ["lightdm", "The target display manager service unit being inspected."]
      ],
      expected: "The service should show active (running) after the graphical login screen starts.",
      fails: "If failed, read the recent log lines in the status output. Missing greeter or Xorg errors usually point to incomplete package installation."
    },
    {
      label: "Confirm the desktop session after login",
      desktop: "xfce",
      sources: sourceRefs("xfce", "xorg"),
      command: "echo $XDG_CURRENT_DESKTOP",
      purpose: "Prints the current desktop environment name from inside a terminal opened after graphical login.",
      words: [
        ["echo", "A built-in shell command that prints the specified text or variable value to standard output."],
        [" ", "A space character used to separate the echo command from the environment variable."],
        ["$XDG_CURRENT_DESKTOP", "The shell environment variable containing the name of the active desktop session environment (like XFCE)."]
      ],
      expected: "Output includes XFCE or a related Xfce desktop name.",
      fails: "If it is empty, the session may still work, but confirm Xfce components such as panel, settings, and terminal are present."
    },
    {
      label: "Open the Xfce terminal",
      desktop: "xfce",
      sources: sourceRefs("xfce"),
      command: "xfce4-terminal",
      purpose: "Starts the terminal emulator installed with the Xfce desktop group.",
      words: [
        ["xfce4-terminal", "The executable launcher command for the default Xfce terminal emulator window."]
      ],
      expected: "A terminal window opens on the desktop.",
      fails: "If the command is not found, the Xfce group may not have installed completely."
    },
    {
      label: "Open audio controls from the desktop",
      sources: sourceRefs("pipewire", "alsa"),
      command: "pavucontrol",
      purpose: "Opens the graphical mixer used later to choose speaker and microphone devices.",
      words: [
        ["pavucontrol", "PulseAudio Volume Control. The executable launcher command that opens the graphical volume and device mixer."]
      ],
      expected: "A volume-control window opens with playback, recording, output, and input tabs.",
      fails: "If it cannot connect to the audio server, continue to the Audio section and check PipeWire/WirePlumber services."
    },
    {
      label: "Reboot into the graphical login",
      sources: sourceRefs("systemctlMan", "displayManager"),
      command: "sudo reboot",
      purpose: "Restarts the machine to verify LightDM starts automatically after boot.",
      words: [
        ["sudo", "Superuser Do. Runs the reboot utility with administrative privileges."],
        [" ", "A space character used to separate the elevation utility from its target command."],
        ["reboot", "A command-line link that requests systemd to restart the system."]
      ],
      expected: "After boot, a LightDM graphical login screen appears without manually running startx or systemctl start lightdm.",
      fails: "If the system returns to a text login, log in and run systemctl status lightdm.",
      desktop: "xfce"
    },
    {
      label: "Install Hyprland desktop path",
      desktop: "hyprland",
      sources: sourceRefs("hyprland", "firefox", "pipewire", "wireplumber", "pacman"),
      command: "sudo pacman -S hyprland kitty xdg-desktop-portal-hyprland firefox pipewire pipewire-pulse wireplumber pavucontrol",
      purpose: "Installs the Hyprland Wayland compositor, Kitty terminal, XDG desktop portal, browser, PipeWire audio stack, and a volume-control tool.",
      words: [
        ["sudo", "Superuser Do. Runs pacman with administrative privileges."],
        [" ", "A space character used to separate the elevation utility from its target command."],
        ["pacman", "Package Manager. The official package manager utility for Arch Linux."],
        [" ", "A space character used to separate the package manager from its options flag."],
        ["-S", "Sync. The command flag that downloads and installs packages from synchronized remote repositories."],
        [" ", "A space character used to separate option flags from the package list."],
        ["hyprland", "The dynamic tiling Wayland compositor."],
        [" ", "A space character used to separate packages."],
        ["kitty", "A fast, GPU-accelerated terminal emulator that acts as the default terminal in Hyprland."],
        [" ", "A space character used to separate packages."],
        ["xdg-desktop-portal-hyprland", "A backend implementation specifically for Hyprland to handle screen sharing, etc."]
      ],
      expected: "pacman shows packages and asks for confirmation. Accept the defaults and type Y to install.",
      fails: "If downloads fail, verify network connectivity and mirrors."
    },
    {
      label: "Start Hyprland from the console",
      desktop: "hyprland",
      sources: sourceRefs("hyprland"),
      command: "Hyprland",
      purpose: "Starts the Hyprland graphical compositor and session from the tty login terminal.",
      words: [
        ["Hyprland", "Starts the compositor executable."]
      ],
      expected: "The screen switches to the graphical Hyprland workspace environment. Open a terminal using Super+Q.",
      fails: "If it fails, confirm you are running from a real tty console and check logs or GPU drivers."
    },
    {
      label: "Confirm the desktop session",
      desktop: "hyprland",
      sources: sourceRefs("hyprland"),
      command: "echo $XDG_CURRENT_DESKTOP",
      purpose: "Prints the active desktop session environment name.",
      words: [
        ["echo", "Prints text output."],
        [" ", "A space character."],
        ["$XDG_CURRENT_DESKTOP", "The shell environment variable containing the active desktop/compositor session name."]
      ],
      expected: "Output is Hyprland.",
      fails: "If it is empty, make sure you are running inside a terminal inside the Hyprland graphical environment."
    }
  ],
  terms: ["desktop environment", "display server", "Xorg", "Xfce", "display manager", "LightDM", "greeter", "session", "Firefox", "PipeWire", "WirePlumber"]
});

insertSectionAfter("Graphical Desktop", {
  title: "Post-Install Baseline",
  summary: "Keep the practical package set small, explain why each piece exists, and verify services before troubleshooting.",
  sources: sourceRefs("pacman", "sudo", "sudoPackage", "networkManager", "networkManagerPackage", "firefox", "pipewire", "pipewirePackage", "pipewirePulsePackage", "wireplumber", "wireplumberPackage", "pavucontrolPackage", "nanoPackage", "xfce4TerminalPackage", "thunarPackage"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Install and verify the smallest practical set for this walkthrough: administrator access, networking, a browser, audio, a terminal/editor, a file manager, and the chosen graphical login path."
    },
    {
      type: "explain",
      title: "KISS package rule",
      text: "Start with packages that directly support the walkthrough goals. Do not install a large pile of nice-to-have software until the system can boot, connect, browse, play sound, and record from the microphone."
    },
    {
      type: "explain",
      title: "Baseline categories",
      text: "Required: sudo, NetworkManager, Firefox, PipeWire, WirePlumber, pipewire-pulse, pavucontrol, nano, xfce4-terminal, and thunar. Desktop path: xorg-server, xfce4, lightdm, and lightdm-gtk-greeter. Hardware-specific: CPU microcode, Bluetooth tools, printer tools, GPU drivers, and laptop power tools."
    },
    {
      type: "checkpoint",
      title: "Do not troubleshoot apps before services",
      text: "If Firefox or audio fails, first verify NetworkManager, DNS, PipeWire, WirePlumber, and the graphical session. A missing service can look like a broken app."
    }
  ],
  commands: [
    {
      label: "Install the practical baseline",
      sources: sourceRefs("pacman", "sudoPackage", "networkManagerPackage", "firefox", "pipewirePackage", "pipewirePulsePackage", "wireplumberPackage", "pavucontrolPackage", "nanoPackage", "xfce4TerminalPackage", "thunarPackage"),
      command: "sudo pacman -S sudo networkmanager firefox pipewire pipewire-pulse wireplumber pavucontrol nano xfce4-terminal thunar",
      purpose: "Installs the practical non-bootloader baseline without repeating the full desktop group. This is useful if some packages were skipped during install.",
      words: [
        ["sudo", "Superuser Do. Runs pacman with administrative privileges."],
        [" ", "A space character used to separate the elevation utility from its target command."],
        ["pacman", "Package Manager. The official package manager utility for Arch Linux."],
        [" ", "A space character used to separate the package manager from its options flag."],
        ["-S", "Sync. The command flag that downloads and installs packages from synchronized remote repositories."],
        [" ", "A space character used to separate option flags from the package list."],
        ["sudo", "The package name of the sudo privilege elevation utility."],
        [" ", "A space character used to separate packages in the list."],
        ["networkmanager", "The package name of the NetworkManager connection service daemon."],
        [" ", "A space character used to separate packages."],
        ["firefox", "The package name of the Firefox web browser."],
        [" ", "A space character used to separate packages."],
        ["pipewire", "The package name of the PipeWire low-latency media router."],
        [" ", "A space character used to separate packages."],
        ["pipewire-pulse", "The package name of the PulseAudio emulation layer for PipeWire."],
        [" ", "A space character used to separate packages."],
        ["wireplumber", "The package name of the WirePlumber session manager."],
        [" ", "A space character used to separate packages."],
        ["pavucontrol", "PulseAudio Volume Control. The graphical mixer utility package."],
        [" ", "A space character used to separate packages."],
        ["nano", "The package name of the nano console text editor."],
        [" ", "A space character used to separate packages."],
        ["xfce4-terminal", "The package name of the graphical terminal emulator for Xfce."],
        [" ", "A space character used to separate packages."],
        ["thunar", "The package name of the Thunar graphical file manager."]
      ],
      expected: "pacman installs missing packages and skips or reinstalls packages already present depending on the prompt.",
      fails: "If pacman cannot download, fix NetworkManager, IP connectivity, and DNS before adding more packages."
    },
    {
      label: "Verify baseline packages are installed",
      sources: sourceRefs("pacman"),
      command: "pacman -Q sudo networkmanager firefox pipewire pipewire-pulse wireplumber pavucontrol nano xfce4-terminal thunar",
      purpose: "Queries the local package database to confirm the practical baseline is installed.",
      words: [
        ["pacman", "Package Manager. The official package manager utility for Arch Linux."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-Q", "Query. The command flag that queries the local package database to check if specific packages are installed."],
        [" ", "A space character used to separate the option flag from the package list."],
        ["sudo networkmanager firefox pipewire pipewire-pulse wireplumber pavucontrol nano xfce4-terminal thunar", "The list of packages being queried: sudo, networkmanager, firefox, pipewire, pipewire-pulse, wireplumber, pavucontrol, nano, xfce4-terminal, and thunar."]
      ],
      expected: "Each package prints with an installed version.",
      fails: "If a package is not found, install it with sudo pacman -S package-name."
    },
    {
      label: "Enable required system services",
      sources: sourceRefs("networkManager", "lightdm", "systemctlMan"),
      command: "sudo systemctl enable --now NetworkManager lightdm",
      purpose: "Enables and starts the system services needed for networking and graphical login.",
      words: [
        ["sudo", "Superuser Do. Runs systemctl with administrative privileges."],
        [" ", "A space character used to separate the elevation utility from its target command."],
        ["systemctl", "systemd Control. The systemd service management utility."],
        [" ", "A space character used to separate the utility name from the command argument."],
        ["enable", "The command argument that registers the target services to start automatically during boot."],
        [" ", "A space character used to separate parameters."],
        ["--now", "The immediate action option flag. This tells systemctl to start the services immediately in the current session, in addition to enabling them at boot."],
        [" ", "A space character used to separate option flags from the services list."],
        ["NetworkManager", "The target network manager daemon service unit."],
        [" ", "A space character used to separate services."],
        ["lightdm", "The target display manager daemon service unit."]
      ],
      expected: "systemctl creates enablement links and starts the services.",
      fails: "If LightDM immediately switches the screen or disrupts the console, that can be normal. If it fails, check systemctl status lightdm."
    },
    {
      label: "Verify required system services",
      sources: sourceRefs("networkManager", "lightdm", "systemctlMan"),
      command: "systemctl is-active NetworkManager lightdm",
      purpose: "Checks that networking and graphical login services are currently active.",
      words: [
        ["systemctl", "systemd Control. The systemd service management utility."],
        [" ", "A space character used to separate the utility name from the command argument."],
        ["is-active", "The query command argument that returns the runtime activation status (active or inactive) of specified services."],
        [" ", "A space character used to separate the command argument from the target services list."],
        ["NetworkManager lightdm", "The service units being checked: NetworkManager and lightdm."]
      ],
      expected: "active is printed for each service.",
      fails: "If NetworkManager is inactive, network setup will be unreliable. If LightDM is inactive, the graphical login will not appear automatically."
    },
    {
      label: "Enable user audio services",
      sources: sourceRefs("pipewire", "wireplumber", "systemctlMan"),
      command: "systemctl --user enable --now pipewire pipewire-pulse wireplumber",
      purpose: "Starts and enables PipeWire audio services for the logged-in user.",
      words: [
        ["systemctl", "systemd Control. The systemd service management utility."],
        [" ", "A space character used to separate the utility name from the user session flag."],
        ["--user", "The user session flag. This tells systemctl to operate on systemd user services for the currently logged-in user rather than system-wide system services."],
        [" ", "A space character used to separate options flags."],
        ["enable", "The command argument that registers the services to start automatically during user session login."],
        [" ", "A space character used to separate parameters."],
        ["--now", "The immediate action option flag that starts the services immediately in the current user session."],
        [" ", "A space character used to separate options flags from the services list."],
        ["pipewire", "The target PipeWire user service unit."],
        [" ", "A space character used to separate services."],
        ["pipewire-pulse", "The target PipeWire-Pulse user service unit."],
        [" ", "A space character used to separate services."],
        ["wireplumber", "The target WirePlumber user service unit."]
      ],
      expected: "Usually no output on success.",
      fails: "Run this from the normal user session, not from root. If user systemd is unavailable, log out and back into the desktop."
    },
    {
      label: "Verify user audio services",
      sources: sourceRefs("pipewire", "wireplumber", "systemctlMan"),
      command: "systemctl --user is-active pipewire pipewire-pulse wireplumber",
      purpose: "Confirms the user audio services are running before speaker or microphone troubleshooting.",
      words: [
        ["systemctl", "systemd Control. The systemd service management utility."],
        [" ", "A space character used to separate the utility name from the user session flag."],
        ["--user", "The user session flag that directs operations to the current user's systemd manager instance."],
        [" ", "A space character used to separate options flags."],
        ["is-active", "The query command argument that returns the runtime activation status of the user services."],
        [" ", "A space character used to separate the command argument from the user services list."],
        ["pipewire pipewire-pulse wireplumber", "The user services being checked: pipewire, pipewire-pulse, and wireplumber."]
      ],
      expected: "active is printed for each service.",
      fails: "If one is inactive, check systemctl --user status service-name and confirm the package is installed."
    },
    {
      label: "Check command availability",
      sources: sourceRefs("firefox", "nanoPackage", "xfce4TerminalPackage", "pavucontrolPackage"),
      command: "command -v firefox nano xfce4-terminal pavucontrol",
      purpose: "Confirms key user-facing commands are present in PATH.",
      words: [
        ["command", "A built-in shell utility that checks command properties and executions."],
        [" ", "A space character used to separate the command utility from its options flag."],
        ["-v", "Verbose/Verify. The option flag that prints the absolute file path of executable commands found on the system PATH."],
        [" ", "A space character used to separate the options flag from the commands list."],
        ["firefox nano xfce4-terminal pavucontrol", "The command executable names being verified: firefox, nano, xfce4-terminal, and pavucontrol."]
      ],
      expected: "A path prints for each command, such as /usr/bin/firefox.",
      fails: "If a command does not print a path, install the package that provides it."
    },
    {
      label: "Hardware-specific packages are a decision, not a default",
      sources: sourceRefs("pacman", "networkManagerPackage", "pipewirePackage"),
      command: "sudo pacman -S intel-ucode amd-ucode bluez bluez-utils",
      purpose: "Shows common hardware-specific packages, but this command should not be blindly copied. Choose only what matches the machine.",
      words: [
        ["sudo", "Superuser Do. Runs pacman with administrative privileges."],
        [" ", "A space character used to separate the elevation utility from its target command."],
        ["pacman", "Package Manager. The official package manager utility for Arch Linux."],
        [" ", "A space character used to separate the package manager from its options flag."],
        ["-S", "Sync. The command flag that downloads and installs packages from synchronized remote repositories."],
        [" ", "A space character used to separate the options flag from the packages list."],
        ["intel-ucode", "Intel Microcode. The package containing microcode updates for Intel CPUs."],
        [" ", "A space character used to separate packages in the list."],
        ["amd-ucode", "AMD Microcode. The package containing microcode updates for AMD CPUs."],
        [" ", "A space character used to separate packages."],
        ["bluez", "The package name of the official Linux Bluetooth protocol stack daemon."],
        [" ", "A space character used to separate packages."],
        ["bluez-utils", "The package name containing Bluetooth command-line tools and utilities."]
      ],
      expected: "Only selected hardware-matching packages should be installed.",
      fails: "Do not install both CPU microcode packages as a teaching shortcut. Identify the CPU first, then choose the matching microcode package."
    }
  ],
  terms: ["package", "repository", "service", "NetworkManager", "Firefox", "PipeWire", "WirePlumber", "nano", "terminal"]
});

insertSectionAfter("Post-Install Baseline", {
  title: "Hardware Detection",
  summary: "Identify CPU, GPU, network, audio, and USB hardware before choosing hardware-specific packages.",
  sources: sourceRefs("pacman", "mesaPackage", "vulkanIntelPackage", "vulkanRadeonPackage", "nvidiaOpenPackage", "nvidiaUtilsPackage"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Keep the default install path simple while still making the machine-specific parts explicit. Hardware packages are chosen from evidence, not guessed from brand names or copied as a bundle."
    },
    {
      type: "warn",
      title: "Do not install every branch",
      text: "Intel CPU microcode, AMD CPU microcode, Mesa Vulkan packages, and NVIDIA packages are not one universal command. Choose the branch that matches the detected hardware. Installing unrelated driver packages can create confusion during troubleshooting."
    },
    {
      type: "explain",
      title: "What usually differs",
      text: "CPU vendor affects microcode. GPU vendor affects graphics packages. Wi-Fi and Bluetooth depend on the adapter. Audio usually starts with PipeWire, but the actual sink/source names come from the detected audio controller."
    }
  ],
  commands: [
    {
      label: "Identify the CPU",
      sources: sourceRefs("installGuide"),
      command: "lscpu | grep -E 'Vendor ID|Model name'",
      purpose: "Shows whether the CPU is Intel or AMD so the matching microcode package can be chosen.",
      words: [
        ["lscpu", "Prints CPU details."],
        ["grep", "Filters text output."],
        ["-E", "Uses extended regular expressions."],
        ["Vendor ID|Model name", "Shows the CPU vendor and human-readable model."]
      ],
      expected: "Vendor ID usually says GenuineIntel or AuthenticAMD.",
      fails: "If lscpu is unavailable, inspect /proc/cpuinfo with grep -E 'vendor_id|model name' /proc/cpuinfo."
    },
    {
      label: "Identify PCI hardware",
      sources: sourceRefs("installGuide"),
      command: "lspci -k | grep -A3 -E 'VGA|3D|Display|Network|Ethernet|Audio'",
      purpose: "Lists graphics, network, Ethernet, and audio controllers with the kernel driver currently attached.",
      words: [
        ["lspci", "Lists PCI devices."],
        ["-k", "Shows kernel drivers and modules for each PCI device."],
        ["grep -A3", "Prints each matching line plus three following lines."],
        ["VGA|3D|Display|Network|Ethernet|Audio", "Device classes relevant to desktop setup."]
      ],
      expected: "Output identifies the GPU vendor, network controller, Ethernet controller, and audio controller if present.",
      fails: "If a needed device is missing, confirm the device is enabled in firmware and physically present."
    },
    {
      label: "Identify USB hardware",
      sources: sourceRefs("installGuide"),
      command: "lsusb",
      purpose: "Lists USB devices such as USB Wi-Fi adapters, Bluetooth adapters, webcams, audio interfaces, and the installer USB.",
      words: [
        ["lsusb", "Lists USB devices."]
      ],
      expected: "USB hardware appears by vendor and product name or ID.",
      fails: "If a USB device is missing, try another port and confirm the device works on another machine."
    },
    {
      label: "Check wireless radio blocks",
      sources: sourceRefs("networkManager"),
      command: "rfkill list",
      purpose: "Shows whether Wi-Fi or Bluetooth radios are blocked by software or a hardware switch.",
      words: [
        ["rfkill", "Reads or changes radio block state."],
        ["list", "Displays current radio devices and block status."]
      ],
      expected: "Wi-Fi and Bluetooth devices, if present, should not be hard blocked.",
      fails: "If hard blocked is yes, use the laptop switch, keyboard toggle, or firmware setting before blaming NetworkManager."
    },
    {
      label: "Intel CPU microcode branch",
      sources: sourceRefs("pacman"),
      command: "sudo pacman -S intel-ucode",
      purpose: "Installs Intel CPU microcode. Use this only when CPU detection shows an Intel CPU.",
      words: [
        ["intel-ucode", "Intel CPU microcode package."]
      ],
      expected: "Use on Intel systems only, then add the matching bootloader microcode entry where the bootloader section says to do so.",
      fails: "If the CPU is AMD, do not use this branch."
    },
    {
      label: "AMD CPU microcode branch",
      sources: sourceRefs("pacman"),
      command: "sudo pacman -S amd-ucode",
      purpose: "Installs AMD CPU microcode. Use this only when CPU detection shows an AMD CPU.",
      words: [
        ["amd-ucode", "AMD CPU microcode package."]
      ],
      expected: "Use on AMD systems only, then add the matching bootloader microcode entry where the bootloader section says to do so.",
      fails: "If the CPU is Intel, do not use this branch."
    },
    {
      label: "Intel graphics branch",
      sources: sourceRefs("mesaPackage", "vulkanIntelPackage", "pacman"),
      command: "sudo pacman -S mesa vulkan-intel",
      purpose: "Installs Mesa OpenGL support and the Intel Vulkan driver for systems whose detected GPU is Intel.",
      words: [
        ["mesa", "Open-source OpenGL drivers."],
        ["vulkan-intel", "Intel Vulkan driver package."]
      ],
      expected: "Use when lspci identifies Intel graphics. If the machine only needs a basic desktop and Vulkan is not needed, Mesa may already arrive as a dependency.",
      fails: "If the GPU is not Intel, choose the matching GPU branch instead."
    },
    {
      label: "AMD graphics branch",
      sources: sourceRefs("mesaPackage", "vulkanRadeonPackage", "pacman"),
      command: "sudo pacman -S mesa vulkan-radeon",
      purpose: "Installs Mesa OpenGL support and the Radeon Vulkan driver for systems whose detected GPU is AMD Radeon.",
      words: [
        ["mesa", "Open-source OpenGL drivers."],
        ["vulkan-radeon", "Radeon Vulkan driver package."]
      ],
      expected: "Use when lspci identifies AMD/ATI Radeon graphics.",
      fails: "If the GPU is not AMD Radeon, choose the matching GPU branch instead."
    },
    {
      label: "NVIDIA graphics branch",
      sources: sourceRefs("nvidiaOpenPackage", "nvidiaUtilsPackage", "pacman"),
      command: "sudo pacman -S nvidia-open nvidia-utils",
      purpose: "Installs NVIDIA open kernel modules and NVIDIA userspace utilities for supported NVIDIA GPUs on the standard linux kernel path.",
      words: [
        ["nvidia-open", "NVIDIA open kernel modules package."],
        ["nvidia-utils", "NVIDIA userspace utilities and libraries."]
      ],
      expected: "Use only when lspci identifies NVIDIA graphics and the selected NVIDIA driver path matches the installed kernel and GPU support.",
      fails: "If the machine has older NVIDIA hardware, a custom kernel, or hybrid graphics, stop and use the NVIDIA-specific documentation before installing random packages."
    },
    {
      label: "Verify selected graphics path",
      sources: sourceRefs("pacman"),
      command: "pacman -Q mesa vulkan-intel vulkan-radeon nvidia-open nvidia-utils",
      purpose: "Checks which graphics packages are installed after choosing a branch.",
      words: [
        ["pacman -Q", "Queries installed packages."],
        ["graphics package names", "The possible packages from the branches above."]
      ],
      expected: "Installed packages print versions. Packages not selected for this machine may print 'was not found'.",
      fails: "Do not treat every missing branch package as a failure. Only the package or packages chosen for this hardware need to be installed."
    }
  ],
  terms: ["hardware detection", "lscpu", "lspci", "lsusb", "rfkill", "GPU", "Mesa", "NVIDIA", "Vulkan", "firmware", "NetworkManager", "PipeWire"]
});

extendSection("Configure System", {
  branch: "systemd-boot",
  blocks: [
    {
      type: "checkpoint",
      title: "systemd-boot assumptions for this path",
      text: "Use this path only when the machine booted the ISO in UEFI mode and the EFI System Partition is mounted at /boot inside the installed system. The commands assume the Linux kernel is installed as /boot/vmlinuz-linux and the initramfs is /boot/initramfs-linux.img."
    },
    {
      type: "explain",
      title: "What systemd-boot reads",
      text: "systemd-boot reads its main settings from /boot/loader/loader.conf and boot entries from /boot/loader/entries/*.conf when the EFI System Partition is mounted at /boot. The entry file tells it which kernel to start and what root filesystem Linux should mount."
    },
    {
      type: "warn",
      title: "The root identifier must match the real root filesystem",
      text: "The example entry uses root=UUID=... because UUIDs are stable. The learner must copy the UUID of the Linux root filesystem, not the EFI partition and not the swap partition."
    },
    {
      type: "checkpoint",
      title: "Headless VM testing note",
      text: "For automated or headless VM validation, the Arch ISO and installed system may need a serial console. In the VM run, adding console=ttyS0,115200 made the live ISO and installed system visible over QEMU serial output. A normal laptop or desktop install usually does not need this option."
    },
    {
      type: "explain",
      title: "bootctl output can mention EFI variables",
      text: "When bootctl install runs inside a chroot or VM environment, it may report that EFI variable modifications were skipped. That is not automatically a failed install. systemd-boot can still copy EFI files, including fallback files, and the real proof is whether the machine boots from the installed disk without the ISO."
    },
    {
      type: "explain",
      title: "FAT32 random seed warning",
      text: "A simple beginner layout mounts the EFI System Partition at /boot, and that filesystem is FAT32. bootctl may warn that the random seed file is on a world-accessible mount. Treat that as a hardening note for later, not as a reason to abandon a successful beginner install."
    }
  ],
  commands: [
    {
      label: "Confirm the EFI partition is mounted at /boot",
      sources: sourceRefs("installGuide", "efiSystemPartition", "systemdBoot", "systemdBootMan"),
      command: "findmnt /boot",
      purpose: "Shows the filesystem mounted at /boot from inside the chroot. For this simple systemd-boot path, /boot should be the EFI System Partition.",
      words: [
        ["findmnt", "A command-line utility used to query and display the status of mounted filesystems in the active system."],
        [" ", "A space character used to separate the utility name from its path argument."],
        ["/boot", "The target directory path being queried to confirm that the EFI System Partition is mounted at /boot inside the chroot."]
      ],
      expected: "A row showing /boot mounted from the EFI partition, usually with a vfat/FAT filesystem.",
      fails: "If /boot is not mounted, exit chroot, mount the EFI partition at /mnt/boot, re-enter chroot, and check again."
    },
    {
      label: "Confirm kernel and initramfs files exist",
      sources: sourceRefs("installGuide", "systemdBootMan"),
      command: "ls -lh /boot/vmlinuz-linux /boot/initramfs-linux.img",
      purpose: "Verifies that the kernel image and initramfs image are present where the boot entry will point.",
      words: [
        ["ls", "List. A utility that lists directory contents, file permissions, owners, sizes, and modification dates."],
        [" ", "A space character used to separate the command name from its options flag."],
        ["-lh", "The long format and human-readable option flags. -l shows detailed attributes and sizes, while -h displays sizes in convenient units (like K, M, G)."],
        [" ", "A space character used to separate options flags from the file path."],
        ["/boot/vmlinuz-linux", "The absolute file path of the compressed Linux kernel image on the boot partition."],
        [" ", "A space character used to separate files."],
        ["/boot/initramfs-linux.img", "The absolute file path of the initial RAM filesystem image (initramfs) on the boot partition."]
      ],
      expected: "Two files are listed with nonzero sizes.",
      fails: "If files are missing, confirm the linux package was installed by pacstrap and that /boot was mounted correctly before kernel installation."
    },
    {
      label: "Get the root filesystem UUID",
      sources: sourceRefs("installGuide", "fileSystems"),
      command: "blkid -s UUID -o value /dev/nvme0n1p2",
      purpose: "Prints only the UUID for the Linux root partition. Replace the device path with the real root partition.",
      words: [
        ["blkid", "Block Device Attribute Utility. A command-line tool that scans block devices to determine filesystem types, labels, and UUID identifiers."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-s UUID", "The select attribute option flag. This tells blkid to restrict its output to only show the UUID field."],
        [" ", "A space character used to separate options flags."],
        ["-o value", "The output format option flag. This tells blkid to print only the raw attribute value, excluding the variable label (e.g. printing 1234-abcd instead of UUID=\"1234-abcd\")."],
        [" ", "A space character used to separate the option flag from the target block device path."],
        ["/dev/nvme0n1p2", "The target partition device path whose UUID is being queried. Replace this example with your real root partition device name."]
      ],
      expected: "A UUID string such as 12345678-90ab-cdef-1234-567890abcdef.",
      fails: "If nothing prints, the partition may not have a filesystem or the wrong partition path was used."
    },
    {
      label: "Create the loader entries directory",
      sources: sourceRefs("loaderConfMan", "systemdBootMan"),
      command: "mkdir -p /boot/loader/entries",
      purpose: "Creates the directory where systemd-boot Type 1 boot entry files are stored.",
      words: [
        ["mkdir", "Make Directory. A utility used to create folders inside a filesystem tree."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-p", "The parent folder option flag. This automatically creates any missing parent directories along the path, and prevents throwing an error if the destination directory already exists."],
        [" ", "A space character used to separate the options flag from the target directory path."],
        ["/boot/loader/entries", "The absolute path of the target directory being created on the boot partition."]
      ],
      expected: "Usually no output.",
      fails: "If /boot is not writable, confirm the EFI partition is mounted at /boot. bootctl install can also create /boot/loader, but creating it here keeps the file-editing order clear."
    },
    {
      label: "Open the systemd-boot main config",
      sources: sourceRefs("loaderConfMan", "systemdBoot", "systemdBootMan"),
      command: "nano /boot/loader/loader.conf",
      purpose: "Opens the main systemd-boot configuration file. This controls the default entry and menu timeout.",
      words: [
        ["nano", "A simple, user-friendly terminal-based text editor."],
        [" ", "A space character used to separate the text editor name from its file path argument."],
        ["/boot/loader/loader.conf", "The systemd-boot global configuration file path on the EFI System Partition."]
      ],
      expected: "nano opens a file. Add the loader.conf content shown in the next card, save, and exit.",
      fails: "If nano says the path does not exist, create /boot/loader first or confirm systemd-boot was installed."
    },
    {
      label: "loader.conf content",
      sources: sourceRefs("loaderConfMan"),
      command: "default arch.conf\ntimeout 5\nconsole-mode keep\neditor no",
      purpose: "Sets the default boot entry, shows the boot menu for 5 seconds, keeps firmware console mode, and disables editing boot options from the boot menu.",
      words: [
        ["default arch.conf", "Configures systemd-boot to automatically boot the entry file named arch.conf if no other choice is made."],
        ["\n", "A newline character used to separate configuration lines."],
        ["timeout 5", "Specifies that the boot menu should be displayed for 5 seconds before booting the default entry."],
        ["\n", "A newline character."],
        ["console-mode keep", "Instructs systemd-boot to retain the resolution display mode chosen by the UEFI firmware instead of resetting it."],
        ["\n", "A newline character."],
        ["editor no", "A security option that disables the interactive kernel parameter editor in the bootloader menu, preventing unauthorized command-line modifications."]
      ],
      expected: "After saving, /boot/loader/loader.conf contains these four lines.",
      fails: "If the machine needs emergency boot-line edits during troubleshooting, editor yes can be used later, but editor no is safer for unattended access."
    },
    {
      label: "Open the Arch boot entry",
      sources: sourceRefs("systemdBootMan", "loaderConfMan"),
      command: "nano /boot/loader/entries/arch.conf",
      purpose: "Creates the boot entry that systemd-boot will show as Arch Linux.",
      words: [
        ["nano", "A simple, user-friendly terminal-based text editor."],
        [" ", "A space character used to separate the text editor name from its file path argument."],
        ["/boot/loader/entries/arch.conf", "The specific boot entry configuration file path for your Arch Linux installation."]
      ],
      expected: "nano opens a new or existing entry file. Add the entry content shown in the next card.",
      fails: "If the directory does not exist, run mkdir -p /boot/loader/entries first."
    },
    {
      label: "arch.conf content with root UUID",
      sources: sourceRefs("systemdBootMan", "loaderConfMan", "installGuide"),
      command: "title Arch Linux\nlinux /vmlinuz-linux\ninitrd /initramfs-linux.img\noptions root=UUID=PASTE-ROOT-UUID-HERE rw",
      purpose: "Defines a boot entry for the normal Arch kernel. Replace PASTE-ROOT-UUID-HERE with the UUID from the root partition.",
      words: [
        ["title Arch Linux", "Sets the human-readable label displayed in the systemd-boot menu."],
        ["\n", "A newline character."],
        ["linux /vmlinuz-linux", "Specifies the path to the Linux kernel image relative to the root of the EFI System Partition."],
        ["\n", "A newline character."],
        ["initrd /initramfs-linux.img", "Specifies the path to the initial RAM disk image relative to the root of the EFI System Partition."],
        ["\n", "A newline character."],
        ["options", "The configuration prefix key used to pass command-line options directly to the Linux kernel during boot."],
        [" ", "A space character."],
        ["root=UUID=PASTE-ROOT-UUID-HERE", "Tells the kernel which physical storage device contains your root filesystem, identifying it by its unique UUID."],
        [" ", "A space character."],
        ["rw", "Mounts the root filesystem in read-write mode at startup so system log and configuration files can be written immediately."]
      ],
      expected: "The file exists at /boot/loader/entries/arch.conf and contains the real root UUID.",
      fails: "If the UUID belongs to the EFI or swap partition, boot will fail. Recheck with blkid and lsblk -f."
    },
    {
      label: "Optional serial-console boot entry variant",
      sources: sourceRefs("systemdBootMan", "loaderConfMan"),
      command: "options root=UUID=PASTE-ROOT-UUID-HERE rw console=ttyS0,115200",
      purpose: "Shows the options line variant used for headless VM testing when boot messages and login need to appear on the first serial port.",
      words: [
        ["options", "The configuration prefix key used to pass command-line options to the Linux kernel."],
        [" ", "A space character."],
        ["root=UUID=PASTE-ROOT-UUID-HERE", "Identifies the root filesystem partition by its UUID."],
        [" ", "A space character."],
        ["rw", "Mounts the root filesystem in read-write mode at startup."],
        [" ", "A space character."],
        ["console=ttyS0,115200", "Instructs the kernel to redirect console output and login prompts to the first serial port (ttyS0) at 115,200 baud, which is commonly used for headless virtual machines."]
      ],
      expected: "Use this variant only for a VM or machine where a serial console is intentionally needed.",
      fails: "For normal graphical or laptop installs, keep the simpler options line unless you know why serial output is required."
    },
    {
      label: "Optional Intel microcode entry line",
      sources: sourceRefs("systemdBootMan", "pacman"),
      command: "initrd /intel-ucode.img",
      purpose: "Shows the extra initrd line used when the intel-ucode package is installed. It must appear before initrd /initramfs-linux.img.",
      words: [
        ["initrd", "Initial RAM Disk. A configuration key that loads an early-boot RAM image."],
        [" ", "A space character."],
        ["/intel-ucode.img", "The CPU microcode patch file path for Intel processors. This must be loaded before the primary kernel initramfs image."]
      ],
      expected: "Only use this line on Intel systems after installing intel-ucode.",
      fails: "Do not add this line if the file does not exist in /boot."
    },
    {
      label: "Optional AMD microcode entry line",
      sources: sourceRefs("systemdBootMan", "pacman"),
      command: "initrd /amd-ucode.img",
      purpose: "Shows the extra initrd line used when the amd-ucode package is installed. It must appear before initrd /initramfs-linux.img.",
      words: [
        ["initrd", "Initial RAM Disk. A configuration key that loads an early-boot RAM image."],
        [" ", "A space character."],
        ["/amd-ucode.img", "The CPU microcode patch file path for AMD processors. This must be loaded before the primary kernel initramfs image."]
      ],
      expected: "Only use this line on AMD systems after installing amd-ucode.",
      fails: "Do not add this line if the file does not exist in /boot."
    },
    {
      label: "Install systemd-boot",
      sources: sourceRefs("bootctlMan", "systemdBoot", "systemdBootMan"),
      command: "bootctl install",
      purpose: "Installs systemd-boot into the EFI System Partition and adds it to the firmware boot loader list.",
      words: [
        ["bootctl", "Boot Control. The command-line utility used to manage the systemd-boot loader and check UEFI status."],
        [" ", "A space character used to separate the utility name from the command argument."],
        ["install", "The command argument that copies the systemd-boot EFI binary files to your EFI System Partition and registers systemd-boot with the UEFI boot manager."]
      ],
      expected: "Output indicates systemd-boot files were installed. It may also create normal and fallback EFI loader paths.",
      fails: "If bootctl cannot find an EFI System Partition, confirm UEFI mode and that the ESP is mounted at /boot. If EFI variable modification is skipped from a chroot, continue to bootctl list/status and the real boot test instead of assuming failure."
    },
    {
      label: "List boot entries before reboot",
      sources: sourceRefs("bootctlMan", "systemdBootMan"),
      command: "bootctl list",
      purpose: "Shows boot loader entries that systemd-boot can see. This validates that arch.conf is readable.",
      words: [
        ["bootctl", "Boot Control. The utility used to manage systemd-boot."],
        [" ", "A space character used to separate the utility name from the command argument."],
        ["list", "The command argument that instructs bootctl to read all active loader configuration files and print the available boot options."]
      ],
      expected: "An entry for Arch Linux or arch.conf appears.",
      fails: "If no Arch entry appears, check /boot/loader/entries/arch.conf path and file contents."
    },
    {
      label: "Check bootctl status",
      sources: sourceRefs("bootctlMan"),
      command: "bootctl status",
      purpose: "Displays firmware, ESP, boot loader, and default-entry information before reboot.",
      words: [
        ["bootctl", "Boot Control. The utility used to manage systemd-boot."],
        [" ", "A space character used to separate the utility name from the command argument."],
        ["status", "The command argument that queries and prints information about UEFI firmware capability, active bootloader files, and target boot entries."]
      ],
      expected: "Status output identifies the EFI System Partition and systemd-boot installation.",
      fails: "If firmware variables cannot be accessed, confirm the ISO was booted in UEFI mode."
    }
  ],
  terms: ["systemd", "bootloader", "loader entry", "kernel command line", "initrd", "UUID", "PARTUUID", "ESP"]
});

extendSection("Configure System", {
  branch: "grub-uefi",
  blocks: [
    {
      type: "checkpoint",
      title: "GRUB UEFI assumptions for this path",
      text: "Use this GRUB path only when the machine booted the ISO in UEFI mode and the EFI System Partition is mounted at /boot inside the installed system. This is an alternative to systemd-boot; a beginner should choose one bootloader path for the install."
    },
    {
      type: "explain",
      title: "What GRUB does in this UEFI path",
      text: "GRUB installs EFI boot files to the EFI System Partition, registers a boot entry with firmware through EFI variables, and reads /boot/grub/grub.cfg to decide which Linux kernel entries to show."
    },
    {
      type: "warn",
      title: "Do not mix bootloader instructions casually",
      text: "Installing both systemd-boot and GRUB can be valid for advanced users, but it adds confusion for beginners. This guide should present GRUB UEFI as a separate branch from systemd-boot UEFI."
    }
  ],
  commands: [
    {
      label: "Install GRUB and EFI boot manager tools",
      sources: sourceRefs("grub", "grubPackage", "efibootmgrPackage", "pacman"),
      command: "pacman -S grub efibootmgr",
      purpose: "Installs GRUB and efibootmgr inside the new Arch system. efibootmgr lets GRUB's installer create or update UEFI firmware boot entries.",
      words: [
        ["pacman", "Package Manager. The standard package management utility for Arch Linux that handles package synchronization, installation, removal, and updates."],
        [" ", "A space character used to separate the utility name from its command flag."],
        ["-S", "Sync. The command flag that instructs pacman to download and install packages from the synchronized remote software repositories."],
        [" ", "A space character used to separate the command flag from the package list."],
        ["grub", "The package name of the GNU GRUB bootloader."],
        [" ", "A space character used to separate packages in the list."],
        ["efibootmgr", "The package name of the Linux user-space tool used to modify the Intel Extensible Firmware Interface (EFI) Boot Manager configuration."]
      ],
      expected: "pacman asks for confirmation and installs GRUB plus efibootmgr.",
      fails: "If package downloads fail, return to network and DNS validation. If efibootmgr is omitted, GRUB UEFI installation may not be able to register firmware entries."
    },
    {
      label: "Confirm UEFI variables are available",
      sources: sourceRefs("installGuide", "efiSystemPartition", "grub"),
      command: "ls /sys/firmware/efi/efivars",
      purpose: "Verifies that the chrooted system can see UEFI firmware variables. GRUB UEFI registration depends on this unless using fallback/removable installation modes.",
      words: [
        ["ls", "List. A utility that lists directory files, folders, and attributes."],
        [" ", "A space character used to separate the utility name from the directory path argument."],
        ["/sys/firmware/efi/efivars", "The absolute kernel directory path exposing UEFI motherboard firmware configurations. If this path is empty or missing, the kernel cannot communicate UEFI parameters to efibootmgr."]
      ],
      expected: "Many UEFI variable files are listed.",
      fails: "If the path is missing, the ISO may have been booted in legacy BIOS mode. Do not use the UEFI GRUB command path until boot mode is understood."
    },
    {
      label: "Confirm the EFI partition is mounted for GRUB",
      sources: sourceRefs("efiSystemPartition", "grub", "grubInstallMan"),
      command: "findmnt /boot",
      purpose: "Checks that /boot is backed by the EFI System Partition for this simple GRUB UEFI layout.",
      words: [
        ["findmnt", "A command-line utility used to query and display the status of mounted filesystems in the active system."],
        [" ", "A space character used to separate the utility name from its path argument."],
        ["/boot", "The target directory path being checked to confirm that the EFI System Partition is mounted at /boot."]
      ],
      expected: "/boot is mounted from the EFI partition, usually with filesystem type vfat.",
      fails: "If /boot is not the EFI partition, either mount the ESP at /boot for this path or adjust --efi-directory to the real ESP mount point."
    },
    {
      label: "Install GRUB for x86_64 UEFI",
      sources: sourceRefs("grub", "grubInstallMan", "efiSystemPartition"),
      command: "grub-install --target=x86_64-efi --efi-directory=/boot --bootloader-id=GRUB",
      purpose: "Installs GRUB EFI files to the EFI System Partition and creates a UEFI firmware boot entry named GRUB.",
      words: [
        ["grub-install", "The GRUB installer utility that copies GRUB module files and compiles the target boot image onto your system."],
        [" ", "A space character used to separate the utility name from its option flags."],
        ["--target=x86_64-efi", "The target architecture flag. This specifies that GRUB should be compiled for 64-bit UEFI systems."],
        [" ", "A space character used to separate option flags."],
        ["--efi-directory=/boot", "The EFI directory flag. This tells grub-install where the EFI System Partition is currently mounted in your file tree."],
        [" ", "A space character used to separate option flags."],
        ["--bootloader-id=GRUB", "The bootloader identifier flag. This sets the directory name on the EFI partition and the name registered in the UEFI boot loader menu."]
      ],
      expected: "Output should end with a successful installation message.",
      fails: "If it cannot find the EFI directory, recheck /boot. If EFI variables fail, confirm UEFI mode and efibootmgr availability."
    },
    {
      label: "Generate the GRUB configuration",
      sources: sourceRefs("grub", "grubMkconfigMan"),
      command: "grub-mkconfig -o /boot/grub/grub.cfg",
      purpose: "Scans the installed system and writes GRUB's main configuration file.",
      words: [
        ["grub-mkconfig", "The GRUB configuration generator utility. It queries installed kernels, initramfs images, and dual-boot configurations, then compiles them into GRUB menu instructions."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-o", "The output option flag. This writes the generated configuration text output directly into a file path rather than printing it to the terminal."],
        [" ", "A space character used to separate the option flag from the destination file path."],
        ["/boot/grub/grub.cfg", "The destination path where GRUB configuration instructions are written."]
      ],
      expected: "Output shows detected Linux images and writes /boot/grub/grub.cfg.",
      fails: "If no Linux image is found, confirm the linux package is installed and /boot contains the kernel/initramfs files."
    },
    {
      label: "Inspect the generated GRUB menu entries",
      sources: sourceRefs("grub", "grubMkconfigMan"),
      command: "grep -n \"menuentry\" /boot/grub/grub.cfg",
      purpose: "Shows the GRUB menu entries generated for the installed system without reading the entire config file.",
      words: [
        ["grep", "Global Regular Expression Print. A command-line utility used to search files for matching patterns."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-n", "The show line numbers option flag. This prefixes each matching line in the output with its corresponding line number in the source file."],
        [" ", "A space character used to separate the option flag from the search term."],
        ["\"menuentry\"", "The search term pattern. In GRUB configuration files, menuentry starts the block definition for a boot menu option."],
        [" ", "A space character used to separate the search term from the target file path."],
        ["/boot/grub/grub.cfg", "The GRUB configuration file path being searched."]
      ],
      expected: "At least one Arch Linux menuentry appears.",
      fails: "If no menuentry appears, regenerate config and verify kernel files exist."
    },
    {
      label: "Check UEFI boot entries",
      sources: sourceRefs("efibootmgrPackage", "grubInstallMan"),
      command: "efibootmgr",
      purpose: "Lists firmware boot entries so the learner can verify a GRUB entry was registered.",
      words: [
        ["efibootmgr", "EFI Boot Manager. The utility used to interact with the UEFI boot configuration variables on the motherboard, listing and ordering boot entries."]
      ],
      expected: "A Boot#### entry named GRUB appears somewhere in the output.",
      fails: "If no GRUB entry appears but grub-install succeeded with --removable or fallback mode, firmware may still boot fallback files. Otherwise recheck UEFI variable access."
    }
  ],
  terms: ["bootloader", "UEFI", "ESP", "kernel", "initramfs", "firmware", "package"]
});

extendSection("Configure System", {
  branch: "grub-bios",
  blocks: [
    {
      type: "checkpoint",
      title: "GRUB legacy BIOS assumptions for this path",
      text: "Use this branch only when the machine booted the ISO in legacy BIOS mode, not UEFI mode. This path does not use an EFI System Partition or UEFI firmware variables."
    },
    {
      type: "explain",
      title: "Why BIOS GRUB is different",
      text: "In UEFI mode, firmware reads bootloader files from a FAT EFI System Partition. In legacy BIOS mode, firmware starts boot code from the disk boot area, and GRUB then loads the rest of its files from /boot/grub."
    },
    {
      type: "warn",
      title: "Install to the disk, not a partition",
      text: "The BIOS GRUB install command targets a whole disk such as /dev/sda or /dev/nvme0n1. Do not use a partition path such as /dev/sda1 or /dev/nvme0n1p1 for this command."
    },
    {
      type: "warn",
      title: "GPT disks need a BIOS boot partition",
      text: "If the disk uses GPT and the machine boots in legacy BIOS mode, GRUB normally needs a tiny BIOS boot partition. This is separate from the EFI System Partition used by UEFI installs."
    }
  ],
  commands: [
    {
      label: "Confirm the ISO was not booted in UEFI mode",
      sources: sourceRefs("installGuide", "grub"),
      command: "ls /sys/firmware/efi/efivars",
      purpose: "Checks whether UEFI variables are available. For a legacy BIOS branch, this path is expected to be missing.",
      words: [
        ["ls", "List. A utility that lists directory files, folders, and attributes."],
        [" ", "A space character used to separate the utility name from the directory path argument."],
        ["/sys/firmware/efi/efivars", "The absolute kernel directory path exposing UEFI motherboard firmware configurations. If the system is booted in legacy BIOS mode, this path does not exist."]
      ],
      expected: "For legacy BIOS mode, this should report that the path does not exist.",
      fails: "If many files are listed, the machine booted in UEFI mode. Use the systemd-boot UEFI path or GRUB UEFI path instead."
    },
    {
      label: "Install GRUB for BIOS systems",
      sources: sourceRefs("grub", "grubPackage", "pacman"),
      command: "pacman -S grub",
      purpose: "Installs the GRUB package inside the new Arch system. efibootmgr is not required for the legacy BIOS path.",
      words: [
        ["pacman", "Package Manager. The standard package management utility for Arch Linux."],
        [" ", "A space character used to separate the utility name from its command flag."],
        ["-S", "Sync. The command flag that instructs pacman to download and install packages from the remote repositories."],
        [" ", "A space character used to separate the command flag from the package name."],
        ["grub", "The package name of the GNU GRUB bootloader."]
      ],
      expected: "pacman installs GRUB successfully.",
      fails: "If downloads fail, return to network and DNS validation before continuing."
    },
    {
      label: "Identify the whole target disk for BIOS GRUB",
      sources: sourceRefs("installGuide", "partitioning", "grub"),
      command: "lsblk -o NAME,SIZE,TYPE,MODEL,MOUNTPOINTS",
      purpose: "Shows the disk and partition layout so the learner can identify the whole target disk, not a partition.",
      words: [
        ["lsblk", "List block devices. A console utility that queries the Linux kernel to list all active storage drives and partition maps."],
        [" ", "A space character used to separate the command name from its options flag."],
        ["-o", "The output columns option flag that tells lsblk to print only the specific columns listed next."],
        [" ", "A space character used to separate the options flag from the column argument list."],
        ["NAME,SIZE,TYPE,MODEL,MOUNTPOINTS", "A comma-separated list of output columns. NAME is the partition device name, SIZE is the storage capacity, TYPE designates drive vs partition, MODEL is the manufacturer hardware model name, and MOUNTPOINTS is where the filesystem is attached."]
      ],
      expected: "The target install drive appears as TYPE disk, with partitions underneath it as TYPE part.",
      fails: "If you cannot identify the whole disk confidently, stop. Installing GRUB to the wrong disk can make the wrong drive boot or fail to boot."
    },
    {
      label: "Check whether the disk uses GPT or MBR",
      sources: sourceRefs("partitioning", "grub"),
      command: "fdisk -l /dev/sda",
      purpose: "Displays partition table information for the example disk. Replace /dev/sda with the real whole disk.",
      words: [
        ["fdisk", "A standard partition table manipulator utility that interacts with partition structures on block devices."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-l", "The list options flag that tells fdisk to print partition layouts and exit."],
        [" ", "A space character used to separate options flags from the target block device path."],
        ["/dev/sda", "The target whole-disk block device path being queried. Replace this example with your real target disk path."]
      ],
      expected: "Output includes a Disklabel type line such as gpt or dos.",
      fails: "If the command says the disk is invalid or missing, use the correct whole disk path from lsblk."
    },
    {
      label: "Install GRUB to a BIOS boot disk",
      sources: sourceRefs("grub", "grubInstallMan"),
      command: "grub-install --target=i386-pc /dev/sda",
      purpose: "Installs GRUB for legacy BIOS booting to the whole disk. Replace /dev/sda with the real target disk.",
      words: [
        ["grub-install", "The GRUB installer utility that copies GRUB module files and compiles the target boot image onto your system."],
        [" ", "A space character used to separate the utility name from its option flags."],
        ["--target=i386-pc", "The target architecture flag. This specifies that GRUB should be compiled for traditional PC legacy BIOS boot mode (i386-pc)."],
        [" ", "A space character used to separate option flags."],
        ["/dev/sda", "The target whole-disk block device path where GRUB's stage 1 boot code will be written. This must be a whole disk (such as /dev/sda or /dev/nvme0n1), never a partition (like /dev/sda1)."]
      ],
      expected: "Output should end with a successful installation message.",
      fails: "If GRUB complains about embedding on a GPT disk, confirm that a BIOS boot partition exists. If you accidentally used /dev/sda1, rerun with the whole disk after confirming the target."
    },
    {
      label: "Generate GRUB config for BIOS boot",
      sources: sourceRefs("grub", "grubMkconfigMan"),
      command: "grub-mkconfig -o /boot/grub/grub.cfg",
      purpose: "Generates the GRUB menu configuration used at boot. This command is shared by GRUB UEFI and GRUB BIOS paths.",
      words: [
        ["grub-mkconfig", "The GRUB configuration generator utility. It queries installed kernels and compiles them into GRUB boot options."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-o", "The output option flag that writes configuration text output directly into a file path."],
        [" ", "A space character used to separate the option flag from the destination file path."],
        ["/boot/grub/grub.cfg", "The destination path where GRUB configuration instructions are written."]
      ],
      expected: "Output mentions found Linux image and initramfs image, then writes grub.cfg.",
      fails: "If no Linux image is found, confirm the linux package is installed and /boot is the correct boot directory."
    },
    {
      label: "Inspect BIOS GRUB menu entries",
      sources: sourceRefs("grub", "grubMkconfigMan"),
      command: "grep -n \"menuentry\" /boot/grub/grub.cfg",
      purpose: "Confirms that the generated GRUB configuration contains boot menu entries.",
      words: [
        ["grep", "Global Regular Expression Print. A command-line utility used to search files for matching patterns."],
        [" ", "A space character used to separate the utility name from its options flag."],
        ["-n", "The show line numbers option flag. This prefixes each matching line in the output with its corresponding line number in the source file."],
        [" ", "A space character used to separate the option flag from the search term."],
        ["\"menuentry\"", "The search term pattern. In GRUB configuration files, menuentry starts the block definition for a boot menu option."],
        [" ", "A space character used to separate the search term from the target file path."],
        ["/boot/grub/grub.cfg", "The GRUB configuration file path being searched."]
      ],
      expected: "At least one Arch Linux menuentry appears.",
      fails: "If no entries appear, regenerate the config and check kernel/initramfs files."
    }
  ],
  terms: ["BIOS", "bootloader", "GRUB", "MBR", "GPT", "BIOS boot partition", "kernel", "initramfs"]
});

extendSection("Firefox", {
  blocks: [
    {
      type: "checkpoint",
      title: "Browser readiness checkpoint",
      text: "Before blaming Firefox, prove four basics: a graphical desktop session exists, raw IP connectivity works, DNS works, and the firefox package is installed. If one of those fails, fix that layer before browser troubleshooting."
    }
  ],
  commands: [
    {
      label: "Confirm graphical session for Firefox",
      sources: sourceRefs("firefox"),
      command: "echo \"$DISPLAY $WAYLAND_DISPLAY $XDG_CURRENT_DESKTOP\"",
      purpose: "Shows whether the current terminal belongs to a graphical session where Firefox can open a window.",
      words: [
        ["echo", "Prints text."],
        ["$DISPLAY", "Environment variable commonly set for X11 graphical sessions."],
        ["$WAYLAND_DISPLAY", "Environment variable commonly set for Wayland graphical sessions."],
        ["$XDG_CURRENT_DESKTOP", "Environment variable that often names the current desktop environment."]
      ],
      expected: "At least one display variable is set, and the desktop name may show something such as XFCE.",
      fails: "If all values are blank, Firefox may be running from a non-graphical console or wrong user session. Log into the graphical desktop and open a terminal there."
    },
    {
      label: "Confirm Firefox package is installed",
      sources: sourceRefs("firefox", "pacman"),
      command: "pacman -Q firefox",
      purpose: "Checks whether the firefox package is installed before troubleshooting browser launch or websites.",
      words: [
        ["pacman", "Arch package manager."],
        ["-Q", "Query installed packages."],
        ["firefox", "The Firefox browser package."]
      ],
      expected: "A line prints with firefox and its installed version.",
      fails: "If the package is not found, install it with sudo pacman -S firefox after network and DNS are working."
    },
    {
      label: "Test raw internet connectivity without DNS",
      sources: sourceRefs("networkConfig"),
      command: "ping -c 3 1.1.1.1",
      purpose: "Tests whether packets can reach a public IP address without needing DNS name lookup.",
      words: [
        ["ping", "Send test packets."],
        ["-c 3", "Stop after 3 packets."],
        ["1.1.1.1", "A public IP address used here to test connectivity without DNS."]
      ],
      expected: "Replies with millisecond timings.",
      fails: "If this fails, fix connection, IP address, or routing before investigating DNS or Firefox."
    },
    {
      label: "Test DNS with a normal domain",
      sources: sourceRefs("dns", "networkConfig"),
      command: "ping -c 3 archlinux.org",
      purpose: "Tests both DNS lookup and network reachability to the resolved address.",
      words: [
        ["ping", "Send test packets."],
        ["archlinux.org", "A domain name that must be resolved through DNS."]
      ],
      expected: "Replies from an IP address associated with the domain.",
      fails: "If the error mentions name resolution, focus on DNS. If it resolves but packets fail, focus on routing or firewall/network conditions."
    },
    {
      label: "Launch Firefox from terminal",
      sources: sourceRefs("firefox"),
      command: "firefox",
      purpose: "Starts Firefox and leaves terminal output visible for debugging if the browser fails to launch.",
      words: [
        ["firefox", "Runs the installed Firefox browser."]
      ],
      expected: "A Firefox window opens in the graphical session.",
      fails: "If there is no graphical desktop or DISPLAY/Wayland session, install and start a desktop environment or window manager first."
    }
  ],
  terms: ["IP address", "route", "package", "repository"]
});

extendSection("Audio", {
  blocks: [
    {
      type: "checkpoint",
      title: "Audio readiness checkpoint",
      text: "Before deep audio troubleshooting, prove the basic chain in order: required packages are installed, user services are active, PipeWire is reachable, output sinks and input sources exist, default devices are selected, mute state is known, and a short record/playback test works."
    },
    {
      type: "explain",
      title: "What the official package metadata says",
      text: "The Arch package metadata describes pipewire as a low-latency audio/video router and processor, and wireplumber as a session/policy manager implementation for PipeWire. The app explanation should preserve that distinction."
    }
  ],
  commands: [
    {
      label: "Confirm audio packages are installed",
      sources: sourceRefs("pipewire", "wireplumber", "pipewirePackage", "wireplumberPackage", "pacman"),
      command: "pacman -Q pipewire pipewire-pulse wireplumber pavucontrol",
      purpose: "Verifies that the required PipeWire audio server, PulseAudio compatibility layer, WirePlumber session manager, and pavucontrol volume control are installed.",
      words: [
        ["pacman", "Arch package manager."],
        ["-Q", "Query installed packages."],
        ["pipewire pipewire-pulse wireplumber pavucontrol", "The packages expected for this simple PipeWire desktop audio path."]
      ],
      expected: "Prints the package name and version number for each installed package.",
      fails: "If a package is missing, install it with sudo pacman -S pipewire pipewire-pulse wireplumber pavucontrol."
    },
    {
      label: "Check PipeWire service status",
      sources: sourceRefs("pipewire", "systemctlMan"),
      command: "systemctl --user status pipewire",
      purpose: "Shows whether the PipeWire user service is loaded and running for the logged-in user.",
      words: [
        ["systemctl", "Controls and inspects systemd services."],
        ["--user", "Inspect services belonging to the current user session."],
        ["status", "Show service state and recent logs."],
        ["pipewire", "The PipeWire service."]
      ],
      expected: "The service should show active (running).",
      fails: "If the user service cannot connect to the bus, log into a normal user session and retry."
    },
    {
      label: "Check WirePlumber service status",
      sources: sourceRefs("wireplumber", "systemctlMan"),
      command: "systemctl --user status wireplumber",
      purpose: "Shows whether the PipeWire session manager is running.",
      words: [
        ["systemctl --user", "Inspect current user's services."],
        ["status", "Show service state."],
        ["wireplumber", "The PipeWire session/policy manager."]
      ],
      expected: "The service should show active (running).",
      fails: "If missing, install wireplumber. If inactive, enable and start it for the user."
    },
    {
      label: "Show PipeWire/Pulse compatibility info",
      sources: sourceRefs("pipewire"),
      command: "pactl info",
      purpose: "Prints information about the PulseAudio-compatible server. With pipewire-pulse, the server name should indicate PipeWire.",
      words: [
        ["pactl", "PulseAudio control tool, also used through PipeWire's PulseAudio compatibility layer."],
        ["info", "Show server information."]
      ],
      expected: "Server information including a server name related to PulseAudio on PipeWire.",
      fails: "If pactl cannot connect, pipewire-pulse may not be installed or running."
    },
    {
      label: "List output sinks",
      sources: sourceRefs("pipewire", "alsa"),
      command: "pactl list short sinks",
      purpose: "Lists audio output devices that apps can play sound through.",
      words: [
        ["pactl", "Audio server control tool."],
        ["list short", "Print a compact list."],
        ["sinks", "Audio outputs such as speakers, HDMI audio, or headphones."]
      ],
      expected: "One or more sinks, such as built-in analog audio, HDMI, USB headset, or Bluetooth output.",
      fails: "If no sinks appear, check hardware detection, ALSA, PipeWire, and WirePlumber status."
    },
    {
      label: "List input sources",
      sources: sourceRefs("pipewire", "alsa"),
      command: "pactl list short sources",
      purpose: "Lists audio input devices such as microphones.",
      words: [
        ["sources", "Audio inputs such as microphones or monitor sources."]
      ],
      expected: "One or more sources. Microphones may appear alongside monitor sources that represent output capture.",
      fails: "If only monitor sources appear, the microphone may be muted, disabled in firmware, unsupported, or not selected in pavucontrol."
    },
    {
      label: "Show default output sink",
      sources: sourceRefs("pipewire"),
      command: "pactl get-default-sink",
      purpose: "Shows which output device new app audio streams will use by default.",
      words: [
        ["pactl", "Audio server control tool."],
        ["get-default-sink", "Print the current default output sink."]
      ],
      expected: "A sink name appears, commonly containing analog, hdmi, usb, or bluetooth-related text.",
      fails: "If no sink is returned, PipeWire may not see an output device or pipewire-pulse may not be reachable."
    },
    {
      label: "Show default input source",
      sources: sourceRefs("pipewire"),
      command: "pactl get-default-source",
      purpose: "Shows which microphone or input source new recording streams will use by default.",
      words: [
        ["get-default-source", "Print the current default input source."],
        ["source", "An audio input such as a microphone, headset mic, or monitor source."]
      ],
      expected: "A source name appears. For a real microphone test, prefer a microphone source instead of a monitor source.",
      fails: "If only a monitor source is default, choose the real microphone in pavucontrol before recording."
    },
    {
      label: "Check output mute state",
      sources: sourceRefs("pipewire"),
      command: "pactl get-sink-mute @DEFAULT_SINK@",
      purpose: "Checks whether the selected default output is muted.",
      words: [
        ["get-sink-mute", "Show mute state for an output sink."],
        ["@DEFAULT_SINK@", "pactl shortcut for the current default output."]
      ],
      expected: "Mute: no.",
      fails: "If it says Mute: yes, unmute the output in pavucontrol or with pactl after confirming the correct device."
    },
    {
      label: "Check input mute state",
      sources: sourceRefs("pipewire"),
      command: "pactl get-source-mute @DEFAULT_SOURCE@",
      purpose: "Checks whether the selected default microphone/input is muted.",
      words: [
        ["get-source-mute", "Show mute state for an input source."],
        ["@DEFAULT_SOURCE@", "pactl shortcut for the current default input."]
      ],
      expected: "Mute: no for the microphone source being tested.",
      fails: "If it says Mute: yes, unmute the input in pavucontrol and confirm the default source is the real microphone."
    },
    {
      label: "Record a short microphone test",
      sources: sourceRefs("alsa", "pipewire"),
      command: "arecord -d 5 test.wav",
      purpose: "Records five seconds from the default microphone into a WAV file.",
      words: [
        ["arecord", "ALSA command-line recording tool."],
        ["-d 5", "Record for 5 seconds."],
        ["test.wav", "Output audio file."]
      ],
      expected: "Recording runs for five seconds and creates test.wav.",
      fails: "If the device is busy or missing, choose the input in pavucontrol and confirm the mic is not muted."
    },
    {
      label: "Play the microphone test",
      sources: sourceRefs("alsa", "pipewire"),
      command: "aplay test.wav",
      purpose: "Plays the recorded WAV file through the default output device.",
      words: [
        ["aplay", "ALSA command-line playback tool."],
        ["test.wav", "The recorded test file."]
      ],
      expected: "The learner hears the recorded microphone audio.",
      fails: "If playback is silent, check output device, volume, mute state, and whether test.wav actually contains audio."
    }
  ],
  terms: ["service", "daemon", "ALSA", "package"]
});

insertSectionAfter("Audio", {
  title: "Safety Hardening: Firewall",
  summary: "Use a simple default-deny incoming firewall path after networking, Firefox, audio, and sudo are working.",
  sources: sourceRefs("security", "ufw", "ufwPackage", "systemctlMan"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Add a beginner firewall baseline for the user's own Arch machine. This page is defensive hardening. It is not for interfering with other people's systems, accounts, files, traffic, or privacy."
    },
    {
      type: "explain",
      title: "What a firewall does",
      text: "A firewall is a network policy tool. It decides which network traffic is allowed and which traffic is blocked. It does not replace updates, good passwords, careful sudo use, or safe software choices."
    },
    {
      type: "explain",
      title: "Inbound versus outbound",
      text: "Inbound traffic comes into this computer from somewhere else. Outbound traffic leaves this computer to reach websites, package mirrors, DNS servers, update servers, and other services. A beginner desktop usually needs outbound traffic, but usually does not need random inbound connections."
    },
    {
      type: "explain",
      title: "Why default-deny incoming is the beginner default",
      text: "Default-deny incoming means the firewall blocks unsolicited inbound connections unless a later rule allows them. This is safer for a beginner desktop because it reduces accidental exposure while still allowing normal outbound web, package, DNS, and update traffic."
    },
    {
      type: "checkpoint",
      title: "Before this page",
      text: "Use this after first boot, after a normal user exists, after sudo works, and after networking is already verified. If remote SSH is your only way into the machine, do not enable a firewall until SSH access rules are explicitly planned."
    },
    {
      type: "warn",
      title: "Security and privacy boundary",
      text: "Only apply firewall and monitoring guidance to systems you own or administer with permission. Respect other people's privacy. Prevention is the main protection; detection and process killing are backup responses."
    }
  ],
  commands: [
    {
      label: "Install UFW",
      sources: sourceRefs("ufw", "ufwPackage", "pacman"),
      command: "sudo pacman -S ufw",
      purpose: "Installs Uncomplicated Firewall, a simpler firewall management tool.",
      words: [
        ["sudo", "Runs the command with administrator privileges."],
        ["pacman", "Arch package manager."],
        ["-S", "Sync/install a package from repositories."],
        ["ufw", "The Uncomplicated Firewall package."]
      ],
      expected: "pacman asks for confirmation, downloads UFW, and installs it.",
      fails: "If downloads fail, fix networking and DNS before continuing. A firewall should not be configured while package installation is broken."
    },
    {
      label: "Set default deny incoming",
      sources: sourceRefs("ufw", "security"),
      command: "sudo ufw default deny incoming",
      purpose: "Sets the default policy for inbound traffic to deny. This blocks unsolicited incoming connections unless later rules allow them.",
      words: [
        ["sudo", "Runs the command with administrator privileges."],
        ["ufw", "Uncomplicated Firewall command."],
        ["default", "Change the default policy used when no specific rule matches."],
        ["deny", "Block the traffic."],
        ["incoming", "Traffic coming into this computer from another device."]
      ],
      expected: "UFW reports that the default incoming policy changed to deny.",
      fails: "If UFW is not found, install the ufw package first. If you rely on remote login, stop and add the needed allow rule before enabling the firewall."
    },
    {
      label: "Set default allow outgoing",
      sources: sourceRefs("ufw", "security"),
      command: "sudo ufw default allow outgoing",
      purpose: "Sets the default policy for outbound traffic to allow so normal browsing, updates, DNS, and package downloads can work.",
      words: [
        ["sudo", "Runs with administrator privileges."],
        ["ufw", "Uncomplicated Firewall command."],
        ["default", "Change default policy."],
        ["allow", "Permit the traffic."],
        ["outgoing", "Traffic leaving this computer toward another device or internet service."]
      ],
      expected: "UFW reports that the default outgoing policy changed to allow.",
      fails: "If outgoing traffic is denied by mistake, browsers, pacman, DNS, and updates may fail."
    },
    {
      label: "Enable and start the UFW service",
      sources: sourceRefs("ufw", "systemctlMan"),
      command: "sudo systemctl enable --now ufw",
      purpose: "Starts UFW now and enables it to start automatically on future boots.",
      words: [
        ["sudo", "Runs with administrator privileges."],
        ["systemctl", "Controls systemd services."],
        ["enable", "Makes the service start automatically during boot."],
        ["--now", "Also start the service immediately."],
        ["ufw", "The UFW systemd service."]
      ],
      expected: "systemctl returns without an error. The service should now be enabled and active.",
      fails: "If the service does not exist, confirm the ufw package installed. If remote access stops working, use local console or recovery access and adjust firewall rules."
    },
    {
      label: "Verify firewall status",
      sources: sourceRefs("ufw"),
      command: "sudo ufw status verbose",
      purpose: "Shows whether UFW is active and prints default incoming/outgoing policies.",
      words: [
        ["sudo", "Runs with administrator privileges."],
        ["ufw", "Uncomplicated Firewall command."],
        ["status", "Show firewall status."],
        ["verbose", "Show more detail, including default policies."]
      ],
      expected: "Status is active. Default incoming policy is deny. Default outgoing policy is allow.",
      fails: "If inactive, check the UFW service. If policies do not match, repeat the default deny incoming and default allow outgoing commands carefully."
    }
  ],
  terms: ["firewall", "inbound", "outbound", "UFW", "sudo", "systemd", "service", "network"]
});

insertSectionAfter("Safety Hardening: Firewall", {
  title: "Safety Hardening: Process Limits",
  summary: "Learn the temporary session-scoped process limit command before permanent PAM or cgroup limits.",
  sources: sourceRefs("security", "bashMan"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Teach a beginner what process-count limiting means without making a permanent system change. This page uses ulimit because it is temporary for the current shell session."
    },
    {
      type: "explain",
      title: "What a process is",
      text: "A process is a running program or command. Firefox can have many processes. A terminal shell is a process. A system service is a process. Process count matters because too many processes can consume CPU, memory, and scheduler attention."
    },
    {
      type: "explain",
      title: "What fork means",
      text: "Fork means one process creates another process. This is normal when a shell starts commands. It becomes dangerous when a broken command, script, or program creates processes repeatedly and quickly. Prevention is the main protection because a system can become hard to control once process creation explodes."
    },
    {
      type: "explain",
      title: "What nproc means",
      text: "nproc means number of processes in this context. A process-count limit says how many processes a user/session may have at once. It is not a CPU speed limit and it is not a memory limit."
    },
    {
      type: "explain",
      title: "Why this ulimit path is temporary",
      text: "ulimit is handled by the current shell. A limit set with ulimit affects that shell and commands started from that shell. It is session-scoped. It is useful for learning and testing, but it is not the final persistent policy for every future login."
    },
    {
      type: "warn",
      title: "Security and privacy boundary",
      text: "Use process limits only on systems/accounts you own or administer with permission. Do not use monitoring or limits to interfere with other people's work or inspect their private activity."
    }
  ],
  commands: [
    {
      label: "Show the current process limit",
      sources: sourceRefs("bashMan", "security"),
      command: "ulimit -u",
      purpose: "Prints the current maximum number of processes allowed for this shell session.",
      words: [
        ["ulimit", "Shell built-in that reads or sets resource limits for the current shell session."],
        ["space after ulimit", "Separates the command word from the option. Without this space, the shell would read different text."],
        ["-u", "Option for the maximum user process count. The dash - starts an option. The letter u selects the process-count limit."],
        ["-", "Dash character. It tells the shell/program that the next character belongs to an option, not a normal word."],
        ["u", "The option letter used by ulimit for user process count."],
        ["ulimit -u", "Combined meaning: ask the current shell to print the process-count limit for this session."]
      ],
      expected: "A number, or sometimes the word unlimited. A number means that many processes are allowed. unlimited means no shell-level process-count cap is currently shown here.",
      fails: "If the shell says ulimit is not found, you may not be in a normal POSIX-style shell. In bash, ulimit is a shell built-in."
    },
    {
      label: "Set a temporary process limit for this shell",
      sources: sourceRefs("bashMan", "security"),
      command: "ulimit -u 1000",
      purpose: "Sets the maximum process count for the current shell session to 1000. This is temporary and affects commands started from this shell.",
      words: [
        ["ulimit", "Shell built-in that sets or reads resource limits."],
        ["space after ulimit", "Separates the command name from the option."],
        ["-u", "Option selecting maximum user processes. Dash means option starts. u means process-count limit."],
        ["space after -u", "Separates the option from the value that follows."],
        ["1000", "The numeric limit value. It means one thousand processes."],
        ["1", "The first digit. In this number it represents one thousand because three zeros follow it."],
        ["0", "Zero digit. The three zeros in 1000 make the value one thousand, not one, ten, or one hundred."],
        ["ulimit -u 1000", "Combined meaning: set this shell session's process-count limit to 1000."]
      ],
      expected: "Usually no output. Silence means the shell accepted the new limit.",
      fails: "If it says operation not permitted, the requested limit may be higher than the allowed hard limit or the current user may not be allowed to raise it. Try a lower number only if you understand why."
    },
    {
      label: "Verify the temporary limit",
      sources: sourceRefs("bashMan"),
      command: "ulimit -u",
      purpose: "Prints the process-count limit again so the user can confirm the shell now reports 1000.",
      words: [
        ["ulimit", "Shell built-in for resource limits."],
        ["-u", "Show the process-count limit."],
        ["ulimit -u", "Combined meaning: print the current shell session's process-count limit."]
      ],
      expected: "The output should be 1000 if the previous command succeeded in this same shell.",
      fails: "If the value did not change, confirm you ran both commands in the same terminal shell. A new terminal may have a different limit."
    }
  ],
  terms: ["process", "fork", "nproc", "ulimit", "shell", "session"]
});

insertSectionAfter("Safety Hardening: Process Limits", {
  title: "Safety Hardening: PAM Limits",
  summary: "Create a persistent process-count policy with /etc/security/limits.conf after understanding temporary ulimit.",
  sources: sourceRefs("limitsConfMan", "pam", "security"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Teach the persistent PAM limits file carefully before editing it. This page is for defensive hardening on systems/accounts the user owns or administers with permission."
    },
    {
      type: "explain",
      title: "What /etc/security/limits.conf is",
      text: "/etc/security/limits.conf is a configuration file. The first slash means start at the top of the Linux filesystem. etc means system configuration. security is the security configuration directory. limits.conf is the file name. The dot in limits.conf separates the base name limits from the conf extension, which usually means configuration."
    },
    {
      type: "explain",
      title: "What PAM is",
      text: "PAM means Pluggable Authentication Modules. PAM is involved when users log in or start sessions through PAM-aware services. PAM can apply limits from limits.conf when a new session starts. This means changes here usually affect future sessions, not every already-open shell immediately."
    },
    {
      type: "explain",
      title: "The four-column syntax",
      text: "limits.conf lines use four fields: domain, type, item, and value. Domain says who the rule applies to. Type says soft, hard, or both. Item says what resource is limited. Value says the number or setting to use."
    },
    {
      type: "explain",
      title: "Soft versus hard limits",
      text: "A soft limit is the normal active limit a session receives. A hard limit is the ceiling. A normal user may be able to lower a soft limit, but usually cannot raise it above the hard limit. For beginner safety, hard nproc is the important protective ceiling."
    },
    {
      type: "explain",
      title: "What nproc means here",
      text: "nproc means maximum number of processes. In limits.conf, nproc is not the command that prints CPU count. Here it is the resource item that limits how many processes a user or group may have."
    },
    {
      type: "warn",
      title: "Lockout and privacy boundary",
      text: "A bad limits policy can stop users from opening shells, terminals, desktops, or services. Keep a recovery path available. Only apply limits to systems/accounts you own or administer with permission."
    }
  ],
  commands: [
    {
      label: "Open the PAM limits file",
      sources: sourceRefs("limitsConfMan", "pam"),
      command: "sudo nano /etc/security/limits.conf",
      purpose: "Opens the PAM limits configuration file for editing with administrator privileges.",
      words: [
        ["sudo", "Runs the command with administrator privileges."],
        ["space after sudo", "Separates sudo from the program it will run."],
        ["nano", "Terminal text editor."],
        ["space after nano", "Separates the editor name from the file path."],
        ["/etc/security/limits.conf", "The full file path being opened."],
        ["/", "Leading slash. It means start at the root of the Linux filesystem."],
        ["etc", "Directory that stores system configuration."],
        ["/ after etc", "Path separator between etc and security."],
        ["security", "Directory for security-related configuration."],
        ["/ after security", "Path separator between security and limits.conf."],
        ["limits.conf", "Configuration file name for PAM limits."],
        ["limits", "Base name of the file. It describes resource limits."],
        [".", "Dot separating the base file name from the extension."],
        ["conf", "Common short form for configuration."]
      ],
      expected: "nano opens /etc/security/limits.conf. Existing comments may start with #. Do not delete unknown existing lines.",
      fails: "If permission is denied, confirm sudo works. If nano is missing, install nano or use another editor only if you know how to save and exit safely."
    },
    {
      label: "Add a hard process-count limit line",
      sources: sourceRefs("limitsConfMan"),
      command: "@users hard nproc 500",
      purpose: "This is the exact line to add inside /etc/security/limits.conf to set a hard process-count limit for members of the users group.",
      words: [
        ["@users hard nproc 500", "Full file line. It belongs inside /etc/security/limits.conf, not directly at the shell prompt."],
        ["@", "At sign. In limits.conf domain syntax, @ before a name means a group, not one literal username."],
        ["users", "Group name. @users means the rule applies to members of the users group."],
        ["space after @users", "Separates the domain field from the type field."],
        ["hard", "Type field. A hard limit is the ceiling a normal user generally cannot raise above."],
        ["space after hard", "Separates the type field from the item field."],
        ["nproc", "Item field. Here it means maximum number of processes."],
        ["space after nproc", "Separates the item field from the value field."],
        ["500", "Value field. It means five hundred processes."],
        ["5", "First digit. With two zeros after it, this represents five hundred."],
        ["0", "Zero digit. The two zeros in 500 make the value five hundred, not five or fifty."]
      ],
      expected: "The file contains a line exactly like @users hard nproc 500. It should not have # in front if the rule is meant to apply.",
      fails: "If you put this in the terminal instead of the file, the shell will likely treat it as an invalid command. Open the file again and add the line inside nano."
    },
    {
      label: "Optional matching soft process-count limit line",
      sources: sourceRefs("limitsConfMan"),
      command: "@users soft nproc 500",
      purpose: "This optional line makes the normal active process-count limit start at 500 for members of the users group.",
      words: [
        ["@users", "Domain field. @ means group, users is the group name."],
        ["soft", "Type field. Soft means the normal active limit a new session starts with."],
        ["nproc", "Item field. Maximum number of processes."],
        ["500", "Value field. Five hundred processes."],
        ["@users soft nproc 500", "Combined meaning: for users group members, start new sessions with a soft process-count limit of 500."]
      ],
      expected: "The line appears in /etc/security/limits.conf without a leading # if you intentionally want the soft limit active.",
      fails: "If users cannot log in after a limit change, boot or log in through a recovery/admin path and remove or raise the limit."
    },
    {
      label: "Save and exit nano",
      sources: sourceRefs("limitsConfMan"),
      command: "Ctrl+O, Enter, Ctrl+X",
      purpose: "Saves the edited limits.conf file and exits nano.",
      words: [
        ["Ctrl+O", "Hold Control and press O. In nano, this means write out, which saves the file."],
        [",", "Comma in this walkthrough separates key actions. Do not type the comma into nano unless editing text."],
        ["Enter", "Confirms the filename nano is saving to."],
        ["Ctrl+X", "Hold Control and press X. In nano, this exits the editor."],
        ["Ctrl", "Control key on the keyboard."],
        ["+", "Plus sign in this walkthrough means press keys together. Do not type the plus sign."]
      ],
      expected: "nano exits and returns to the shell prompt after saving.",
      fails: "If nano asks about a modified buffer, choose to save only if the file contents are correct. If unsure, cancel and review the lines."
    },
    {
      label: "Verify the file contains the nproc lines",
      sources: sourceRefs("limitsConfMan"),
      command: "grep -n \"nproc\" /etc/security/limits.conf",
      purpose: "Prints lines in limits.conf that contain nproc so the user can verify the policy text.",
      words: [
        ["grep", "Searches text for matching lines."],
        ["space after grep", "Separates the command from its option."],
        ["-n", "Show matching line numbers. Dash starts the option. n means line number."],
        ["space after -n", "Separates the option from the search pattern."],
        ["\"nproc\"", "Quoted search pattern. The quotes group nproc as the text to search for."],
        ["\"", "Double quote character. It starts or ends the quoted text."],
        ["nproc", "The text being searched for."],
        ["/etc/security/limits.conf", "The file being searched."]
      ],
      expected: "The output shows the nproc lines you added, with line numbers. Lines starting with # are comments and are not active rules.",
      fails: "If nothing prints, the file may not contain nproc. Reopen it with sudo nano /etc/security/limits.conf and check the exact spelling."
    }
  ],
  terms: ["PAM", "limits.conf", "soft limit", "hard limit", "nproc", "process", "sudo", "nano"]
});

insertSectionAfter("Safety Hardening: PAM Limits", {
  title: "Safety Hardening: Cgroup Plan",
  summary: "Plan CPU, memory, and task limits with systemd cgroup resource controls before applying them.",
  sources: sourceRefs("systemdResourceControlMan", "systemdSliceMan", "systemdUnitMan", "security"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Explain cgroup resource controls clearly before the app gives a full applied policy. This page is a plan and education step, not a universal copy/paste hardening recipe."
    },
    {
      type: "explain",
      title: "What cgroups are",
      text: "A cgroup is a Linux kernel control group. It groups processes so limits can be applied to the group. systemd uses cgroups underneath its units, services, scopes, sessions, and slices."
    },
    {
      type: "explain",
      title: "CPU versus memory versus tasks",
      text: "CPU control limits processor time. Memory control limits RAM use. Task control limits how many tasks/processes can exist inside a unit or slice. These are different controls and they solve different problems."
    },
    {
      type: "explain",
      title: "What a user slice is",
      text: "A systemd slice groups work. User sessions normally live under user-related slices. Limiting a user slice can affect everything inside that user's session, including terminals, browsers, desktop services, and background apps."
    },
    {
      type: "explain",
      title: "What a drop-in is",
      text: "A drop-in is an extra config file in a directory ending with .d. It changes a unit without replacing the full original unit file. Drop-ins are powerful because a few lines can change behavior for many processes."
    },
    {
      type: "warn",
      title: "Do not apply blindly",
      text: "Bad CPU, memory, or task limits can freeze apps, break logins, stop desktop sessions, or make troubleshooting harder. Use this page to understand the exact file contents before applying any real override."
    }
  ],
  commands: [
    {
      label: "Example user slice drop-in path",
      sources: sourceRefs("systemdUnitMan", "systemdSliceMan"),
      command: "/etc/systemd/system/user-1000.slice.d/50-limits.conf",
      purpose: "Shows an example path for a systemd drop-in file targeting a user slice. This is an example path, not a universal value.",
      words: [
        ["/etc/systemd/system/user-1000.slice.d/50-limits.conf", "Full example path for a systemd drop-in file."],
        ["/", "Leading slash. Start at the root of the filesystem."],
        ["etc", "System configuration directory."],
        ["systemd", "Configuration area for systemd."],
        ["system", "System-level unit directory."],
        ["user-1000.slice.d", "Drop-in directory for the example user-1000.slice unit."],
        ["user", "Indicates a user-related slice name."],
        ["-", "Dash separating words/numbers in the unit name."],
        ["1000", "Example numeric user ID. This must match the real user's UID if this path is ever used."],
        [".slice", "Systemd unit type suffix for a slice unit."],
        [".d", "Drop-in directory suffix. Files inside extend or override the unit."],
        ["50-limits.conf", "Example drop-in file name. 50 controls ordering relative to other drop-ins; limits describes the purpose; conf means configuration."]
      ],
      expected: "The user understands this is a path example for planning. It should not be created until the exact target user/slice is verified.",
      fails: "If the UID or slice name is wrong, the drop-in may apply to the wrong target or not apply at all."
    },
    {
      label: "Example drop-in file contents",
      sources: sourceRefs("systemdResourceControlMan", "systemdUnitMan"),
      command: "[Slice]\nCPUQuota=50%\nMemoryMax=2G\nTasksMax=500",
      purpose: "Shows exact example file contents for a slice drop-in that limits CPU, memory, and task count.",
      words: [
        ["[Slice]", "Section header. Square brackets mark the section. Slice means these settings belong to a slice unit."],
        ["[", "Opening square bracket. It starts the section name."],
        ["Slice", "Section name for slice-unit settings."],
        ["]", "Closing square bracket. It ends the section header."],
        ["CPUQuota=50%", "Line setting a CPU quota of fifty percent."],
        ["CPUQuota", "systemd resource-control key for CPU time quota."],
        ["=", "Equals sign. It connects the setting name to its value."],
        ["50%", "Value meaning fifty percent of one CPU's worth of time, as a simple beginner example."],
        ["MemoryMax=2G", "Line setting a maximum memory amount of 2 gigabytes."],
        ["MemoryMax", "systemd resource-control key for maximum memory."],
        ["2G", "Value meaning two gigabytes in this example."],
        ["TasksMax=500", "Line setting a maximum task/process count."],
        ["TasksMax", "systemd key for maximum tasks in the unit or slice."],
        ["500", "Value meaning five hundred tasks/processes."]
      ],
      expected: "The user can read every line and explain what it would do before any file is created.",
      fails: "If these values are too low, graphical sessions, browsers, terminals, or services may fail. Plan values conservatively and keep recovery access."
    },
    {
      label: "Verify resource-control properties later",
      sources: sourceRefs("systemdResourceControlMan"),
      command: "systemctl show user-1000.slice -p CPUQuotaPerSecUSec -p MemoryMax -p TasksMax",
      purpose: "Shows example verification for resource-control values on a user slice after a real policy is applied.",
      words: [
        ["systemctl", "Tool for inspecting and controlling systemd."],
        ["show", "Print systemd unit properties."],
        ["user-1000.slice", "Example slice unit name. 1000 must match the real user's UID if used."],
        ["-p", "Property filter option. Dash starts the option. p means property."],
        ["CPUQuotaPerSecUSec", "Property related to CPU quota."],
        ["MemoryMax", "Property for maximum memory setting."],
        ["TasksMax", "Property for maximum task count."]
      ],
      expected: "systemctl prints the requested properties. Values should match the applied policy after daemon reload/session restart as appropriate.",
      fails: "If the unit is not found, the target slice name may be wrong or the user session may not exist."
    }
  ],
  terms: ["cgroup", "systemd slice", "drop-in", "CPUQuota", "MemoryMax", "TasksMax", "systemd", "process"]
});

insertSectionAfter("Safety Hardening: Cgroup Plan", {
  title: "Safety Hardening: Restricted Shell Plan",
  summary: "Understand login shells and restricted shells before changing any account's shell.",
  sources: sourceRefs("chshMan", "shellsMan", "bashRestrictedMan", "usersGroups", "security"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Explain restricted shell access as a defensive planning topic. The beginner rule is simple: do not restrict the administrator account, do not restrict your only recovery account, and do not apply shell restrictions to anyone without permission."
    },
    {
      type: "explain",
      title: "What a login shell is",
      text: "A login shell is the shell program started when a user logs in. Common examples are /bin/bash and /usr/bin/zsh. If the login shell is wrong, missing, or too restricted, the user may not be able to use the account normally."
    },
    {
      type: "explain",
      title: "What a restricted shell is",
      text: "A restricted shell limits some shell behavior. For example, restricted bash can limit changing directories, changing some environment variables, or running commands with slash characters in the name. It is not a full sandbox and it is not a replacement for permissions, separate users, containers, or careful service design."
    },
    {
      type: "explain",
      title: "Who should receive restrictions",
      text: "Restrictions should only be considered for deliberately limited accounts, such as a training account, kiosk-like account, or account made for a narrow task. Do not apply this to root, your main administrator account, or the only account that can recover the system."
    },
    {
      type: "explain",
      title: "What restrictions do not protect against",
      text: "A restricted shell does not automatically protect private files if file permissions are wrong. It does not stop every program from doing dangerous things. It does not replace firewall rules, process limits, cgroups, updates, backups, or least-privilege account design."
    },
    {
      type: "warn",
      title: "Lockout warning",
      text: "Changing a login shell can lock out a user. Always keep a separate known-working admin path before testing shell restrictions. The app blocks shell-changing commands behind both the lockout gate and the security/privacy gate."
    }
  ],
  commands: [
    {
      label: "View valid login shells",
      sources: sourceRefs("shellsMan"),
      command: "cat /etc/shells",
      purpose: "Prints the system's list of valid login shells.",
      words: [
        ["cat", "Prints file contents to the terminal."],
        ["space after cat", "Separates the command from the file path."],
        ["/etc/shells", "File listing valid login shells."],
        ["/", "Leading slash. Start at the root of the filesystem."],
        ["etc", "System configuration directory."],
        ["shells", "File name containing known shell paths."]
      ],
      expected: "A list of shell paths, often including /bin/sh and /bin/bash. The exact list depends on installed shells.",
      fails: "If the file is missing or empty, do not change login shells until the system shell configuration is understood."
    },
    {
      label: "Example restricted bash path",
      sources: sourceRefs("bashRestrictedMan", "shellsMan"),
      command: "/bin/rbash",
      purpose: "Shows a common restricted bash path example. This is a value used as a shell path, not a command to run blindly.",
      words: [
        ["/bin/rbash", "Example path for restricted bash."],
        ["/", "Leading slash. Start at filesystem root."],
        ["bin", "Directory for essential command binaries on many systems."],
        ["/ after bin", "Path separator between bin and rbash."],
        ["rbash", "Restricted bash program name or symlink name."],
        ["r", "The r hints restricted in this name."],
        ["bash", "The Bash shell."]
      ],
      expected: "The user understands /bin/rbash is only an example and must exist in /etc/shells before being used as a login shell.",
      fails: "If /bin/rbash does not exist or is not listed in /etc/shells, do not set it as a user's shell."
    },
    {
      label: "Example shell change command for a limited account",
      sources: sourceRefs("chshMan", "usersGroups", "bashRestrictedMan"),
      command: "sudo chsh -s /bin/rbash limiteduser",
      purpose: "Example command showing how a login shell would be changed for a deliberately limited account. Replace limiteduser with the exact account name only after planning.",
      words: [
        ["sudo", "Runs the command with administrator privileges."],
        ["chsh", "Change shell command."],
        ["-s", "Option selecting the shell path. Dash starts the option; s means shell."],
        ["/bin/rbash", "Example restricted shell path."],
        ["limiteduser", "Placeholder account name. This must be replaced with the real limited account, never the admin account unless deliberately intended and recoverable."],
        ["sudo chsh -s /bin/rbash limiteduser", "Combined meaning: as administrator, change limiteduser's login shell to /bin/rbash."]
      ],
      expected: "If used later with a real account and valid shell, the account's login shell changes.",
      fails: "If the user cannot log in afterward, recover through another admin account, root shell, or Arch ISO path and change the shell back to a normal valid shell."
    },
    {
      label: "Example restore command",
      sources: sourceRefs("chshMan", "usersGroups"),
      command: "sudo chsh -s /bin/bash limiteduser",
      purpose: "Example command to restore a limited account back to normal bash as its login shell.",
      words: [
        ["sudo", "Administrator privileges."],
        ["chsh", "Change shell."],
        ["-s", "Shell option."],
        ["/bin/bash", "Normal bash shell path example."],
        ["limiteduser", "Placeholder for the exact account being restored."],
        ["sudo chsh -s /bin/bash limiteduser", "Combined meaning: restore limiteduser's login shell to /bin/bash."]
      ],
      expected: "The target account uses /bin/bash for future logins after the change.",
      fails: "If /bin/bash is not valid on this system, inspect /etc/shells and choose the correct normal shell path."
    }
  ],
  terms: ["login shell", "restricted shell", "/etc/shells", "rbash", "sudo", "shell", "root"]
});

insertSectionAfter("Safety Hardening: Restricted Shell Plan", {
  title: "Safety Hardening: htop Monitoring",
  summary: "Use htop to observe process behavior, process trees, users, CPU, memory, and process-count clues.",
  sources: sourceRefs("htopPackage", "security"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Teach monitoring as observation first. htop helps identify what is running, who owns it, and whether CPU, memory, or process count looks abnormal."
    },
    {
      type: "explain",
      title: "What htop shows",
      text: "htop is an interactive process viewer. It shows process IDs, users, CPU use, memory use, command names, and live activity. It helps answer what is running right now."
    },
    {
      type: "explain",
      title: "Process tree mode",
      text: "Process tree mode groups child processes under parent processes. This matters because a runaway child process may have been started by a shell, service, browser, terminal, script, or desktop component."
    },
    {
      type: "explain",
      title: "User filtering",
      text: "User filtering narrows the view to one user account. This is safer than looking at everything when you are trying to understand your own session. Respect privacy and do not inspect other users without permission."
    },
    {
      type: "explain",
      title: "CPU, memory, and process-count clues",
      text: "High CPU can mean a process is constantly working. High memory can mean a process is storing too much data. Many repeated similar processes can indicate a fork loop or runaway launcher. These are clues, not proof by themselves."
    },
    {
      type: "warn",
      title: "Safe termination choices",
      text: "Do not kill processes blindly. Killing a process can destroy unsaved work, interrupt package operations, stop a desktop session, or hide the real cause. First identify the user, parent process, command, and whether the process belongs to important system work."
    }
  ],
  commands: [
    {
      label: "Install htop",
      sources: sourceRefs("htopPackage", "pacman"),
      command: "sudo pacman -S htop",
      purpose: "Installs the htop process viewer from Arch repositories.",
      words: [
        ["sudo", "Runs the command with administrator privileges."],
        ["pacman", "Arch package manager."],
        ["-S", "Install/sync package from repositories."],
        ["htop", "Package name for the interactive process viewer."]
      ],
      expected: "pacman asks for confirmation and installs htop.",
      fails: "If downloads fail, fix networking and DNS before installing monitoring tools."
    },
    {
      label: "Open htop",
      sources: sourceRefs("htopPackage"),
      command: "htop",
      purpose: "Starts the interactive htop process viewer.",
      words: [
        ["htop", "Interactive process viewer command."],
        ["h", "First letter of htop. Historically htop is a more interactive process viewer than top."],
        ["top", "Part of the name that hints it shows top/current process activity."],
        ["htop", "Combined meaning: open the htop process monitor."]
      ],
      expected: "A full-screen terminal interface appears with CPU/memory meters and a process list.",
      fails: "If htop is not found, install the htop package first."
    },
    {
      label: "Use htop tree mode",
      sources: sourceRefs("htopPackage"),
      command: "F5",
      purpose: "Toggles tree view inside htop so parent and child processes are shown together.",
      words: [
        ["F5", "Function key 5. In htop, it toggles tree mode on many default key layouts."],
        ["F", "Function-key label prefix on the keyboard."],
        ["5", "The number five key in the function-key row."],
        ["tree mode", "View that shows parent/child process relationships."]
      ],
      expected: "Processes become visually nested under parent processes.",
      fails: "If F5 does not work in the terminal, use htop's on-screen help or menu keys for tree view."
    },
    {
      label: "Filter htop to one user",
      sources: sourceRefs("htopPackage"),
      command: "u",
      purpose: "Opens the user filter in htop so the view can focus on one account.",
      words: [
        ["u", "Lowercase letter u. In htop, this commonly opens user selection/filtering."],
        ["user filter", "A view control that shows processes for the selected user."],
        ["u", "In this context, u points to user, not the ulimit -u process-count option."]
      ],
      expected: "htop lets the user choose an account and then shows processes for that account.",
      fails: "If the key binding differs, use htop help. Do not inspect another user's processes unless you own/administer the system with permission."
    },
    {
      label: "Read htop columns before acting",
      sources: sourceRefs("htopPackage"),
      command: "PID USER CPU% MEM% COMMAND",
      purpose: "Names the important htop columns to inspect before deciding whether a process is suspicious.",
      words: [
        ["PID", "Process ID. Unique number for one running process."],
        ["USER", "Account that owns the process."],
        ["CPU%", "Approximate CPU use percentage."],
        ["MEM%", "Approximate memory use percentage."],
        ["COMMAND", "Command or program name associated with the process."],
        ["%", "Percent sign. It means the number is a percentage, not a raw count."]
      ],
      expected: "The user can identify owner, process identity, CPU use, memory use, and command name before any termination choice.",
      fails: "If columns are hidden or confusing, do not act yet. Adjust htop columns or use another inspection command later."
    },
    {
      label: "Exit htop safely",
      sources: sourceRefs("htopPackage"),
      command: "q",
      purpose: "Quits htop without killing a process.",
      words: [
        ["q", "Lowercase q. In many terminal programs, q means quit."],
        ["quit", "Exit the viewer and return to the shell prompt."],
        ["q", "This key closes htop; it does not terminate selected processes."]
      ],
      expected: "htop closes and the terminal prompt returns.",
      fails: "If q does not exit, use the on-screen help or close the terminal only if no important command is running there."
    }
  ],
  terms: ["htop", "PID", "PPID", "process tree", "process", "CPUQuota", "MemoryMax"]
});

insertSectionAfter("Safety Hardening: htop Monitoring", {
  title: "Safety Hardening: Process Explosion Detection",
  summary: "Detect runaway process creation with counts, user filtering, and process trees before any kill decision.",
  sources: sourceRefs("security"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Teach detection before response. The user should first identify symptoms, count processes, identify the account involved, and inspect the process tree."
    },
    {
      type: "explain",
      title: "Symptoms of runaway process creation",
      text: "Symptoms can include a suddenly slow desktop, fans spinning hard, terminal commands taking a long time, many repeated process names, memory pressure, high CPU use, or inability to start new programs."
    },
    {
      type: "explain",
      title: "Why process counts matter",
      text: "A process explosion means many processes are being created. Counting processes gives a safer first clue than guessing from one busy process. A high count alone is not proof, but a rapidly rising count is a serious warning."
    },
    {
      type: "explain",
      title: "Identify user and parent before action",
      text: "Before terminating anything, identify the user account, process name, PID, PPID, and parent process tree. This helps avoid killing unrelated work, a package manager, a desktop component, or someone else's session."
    },
    {
      type: "warn",
      title: "Do not kill blindly",
      text: "Killing processes can destroy unsaved work and hide the root cause. Containment is not the cure. The real cure is prevention: limits, safer scripts, fixed service configs, removing unsafe triggers, or correcting the command that caused the explosion."
    }
  ],
  commands: [
    {
      label: "Count all visible processes",
      sources: sourceRefs("security"),
      command: "ps -e --no-headers | wc -l",
      purpose: "Counts visible processes by listing processes, removing the header line, and counting output lines.",
      words: [
        ["ps", "Process status command. It prints process information."],
        ["space after ps", "Separates the command from its options."],
        ["-e", "Show every process visible to this command. Dash starts the option; e means every/all processes in this context."],
        ["space after -e", "Separates one option from the next option."],
        ["--no-headers", "Do not print the header row. Two dashes mark a long option; no-headers means omit column headings."],
        ["|", "Pipe character. It sends output from the command on the left into the command on the right."],
        ["wc", "Word count command."],
        ["-l", "Count lines. Dash starts the option; l means lines."],
        ["ps -e --no-headers | wc -l", "Combined meaning: list processes without a header, then count how many process lines were printed."]
      ],
      expected: "A single number prints. Run it more than once if you are checking whether the count is rising quickly.",
      fails: "If the number is high, do not assume the cause yet. Continue by identifying users and process trees."
    },
    {
      label: "Count one user's processes",
      sources: sourceRefs("security"),
      command: "ps -u USERNAME --no-headers | wc -l",
      purpose: "Counts visible processes owned by one user. Replace USERNAME with the exact account name.",
      words: [
        ["ps", "Process status command."],
        ["-u", "Select processes by user. Dash starts the option; u means user in this command."],
        ["USERNAME", "Placeholder. Replace with the exact user account name, such as the normal username from Device Mapping."],
        ["--no-headers", "Omit the header row."],
        ["|", "Pipe output into the next command."],
        ["wc -l", "Count output lines."],
        ["ps -u USERNAME --no-headers | wc -l", "Combined meaning: count processes owned by USERNAME."]
      ],
      expected: "A single number prints for that user's process count.",
      fails: "If USERNAME is wrong, the count may be zero or misleading. Verify the account name before acting."
    },
    {
      label: "List processes with parent IDs",
      sources: sourceRefs("security"),
      command: "ps -eo pid,ppid,user,comm --sort=ppid",
      purpose: "Shows process IDs, parent process IDs, users, and command names sorted by parent process ID.",
      words: [
        ["ps", "Process status command."],
        ["-eo", "Options combined. Dash starts options. e means every process. o means choose output columns."],
        ["pid,ppid,user,comm", "Comma-separated column list. pid is process ID. ppid is parent process ID. user is owner. comm is command name."],
        ["--sort=ppid", "Long option sorting output by parent process ID. Equals sign connects sort to ppid."],
        ["=", "Equals sign. It assigns the sort key value to the --sort option."]
      ],
      expected: "A table appears with PID, PPID, USER, and COMMAND-style data. Similar PPID values can reveal groups of child processes from the same parent.",
      fails: "If the list is too long, use htop tree mode or filter by user before deciding what matters."
    },
    {
      label: "Show a process tree",
      sources: sourceRefs("security"),
      command: "pstree -ap",
      purpose: "Shows processes as a tree with command arguments and process IDs.",
      words: [
        ["pstree", "Prints processes as a tree."],
        ["space after pstree", "Separates the command from its options."],
        ["-ap", "Combined short options. Dash starts options. a shows arguments. p shows process IDs."],
        ["a", "Option letter for arguments."],
        ["p", "Option letter for process IDs."],
        ["pstree -ap", "Combined meaning: show process parent/child relationships with arguments and PIDs."]
      ],
      expected: "A tree appears. Look for one parent with many repeated child processes or a script/service spawning many copies.",
      fails: "If pstree is not installed, use htop tree mode or ps parent-ID output instead."
    }
  ],
  terms: ["runaway process", "process", "fork", "PID", "PPID", "process tree", "pstree", "wc"]
});

insertSectionAfter("Safety Hardening: Process Explosion Detection", {
  title: "Safety Hardening: Alert Planning",
  summary: "Plan process-count and fork-rate alerts without requiring Prometheus in the base install.",
  sources: sourceRefs("security"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Teach alert concepts before choosing a monitoring stack. This page does not require Prometheus. It explains the ideas a future Prometheus-style alert would use."
    },
    {
      type: "explain",
      title: "What an alert is",
      text: "An alert is a notification that a measured condition crossed a threshold. An alert does not fix the problem. It tells the user to look."
    },
    {
      type: "explain",
      title: "Metric, threshold, and time window",
      text: "A metric is the value being measured. A threshold is the line that triggers attention. A time window says how long the condition must be true before warning. These three pieces prevent noisy alerts."
    },
    {
      type: "explain",
      title: "Process-count alert idea",
      text: "A process-count alert watches how many processes exist for the system or for one user. Example idea: warn if a normal desktop user has more than 500 processes for several minutes. The number must be adjusted for the real machine."
    },
    {
      type: "explain",
      title: "Fork-rate alert idea",
      text: "A fork-rate alert watches how quickly new processes are being created. This can catch a process explosion earlier than a simple total count, because the total may be rising fast even before the system is unusable."
    },
    {
      type: "warn",
      title: "Alerts are detection, not prevention",
      text: "Alerts are Layer 2 detection. They are not the cure. Prevention still comes from limits, least privilege, safe scripts, fixed service configs, and removing unsafe triggers."
    },
    {
      type: "warn",
      title: "Test alerts before trusting them",
      text: "An untested alert is just a guess. Test that it fires when expected, stays quiet during normal work, and explains what the user should check next."
    }
  ],
  commands: [
    {
      label: "Process-count alert idea",
      sources: sourceRefs("security"),
      command: "process_count_for_user > 500 for 5 minutes",
      purpose: "Plain-language alert idea: warn when one user's process count stays above a chosen threshold long enough to matter.",
      words: [
        ["process_count_for_user", "Placeholder metric name. It means the number of processes owned by one user."],
        ["_", "Underscore character. It joins words inside this placeholder metric name."],
        [">", "Greater-than sign. It means the value on the left is larger than the value on the right."],
        ["500", "Example threshold. It means five hundred processes. This must be tuned for the real system."],
        ["for", "Duration word. It means the condition must stay true for a period of time."],
        ["5 minutes", "Example time window. It reduces alerts from brief harmless spikes."],
        ["process_count_for_user > 500 for 5 minutes", "Combined meaning: alert only if the user's process count stays above 500 for five minutes."]
      ],
      expected: "The user understands this is an alert design idea, not a shell command.",
      fails: "If treated as a terminal command, it will fail. It belongs in future monitoring design, not the shell."
    },
    {
      label: "Fork-rate alert idea",
      sources: sourceRefs("security"),
      command: "new_processes_per_minute > 120 for 2 minutes",
      purpose: "Plain-language alert idea: warn when new processes are being created unusually quickly.",
      words: [
        ["new_processes_per_minute", "Placeholder metric name. It means how many new processes appear each minute."],
        ["per", "Means for each. Here it describes a rate per minute."],
        ["minute", "Time unit used for the rate."],
        [">", "Greater-than sign."],
        ["120", "Example threshold. It means one hundred twenty new processes per minute."],
        ["for 2 minutes", "Example duration. The condition must continue for two minutes before warning."],
        ["new_processes_per_minute > 120 for 2 minutes", "Combined meaning: alert if process creation remains very fast for two minutes."]
      ],
      expected: "The user understands fork-rate alerts detect rapid process creation and need real baseline testing.",
      fails: "If the threshold is too low, normal app launches may trigger false positives. If too high, the alert may fire too late."
    },
    {
      label: "Alert test checklist",
      sources: sourceRefs("security"),
      command: "normal baseline, trigger condition, alert fires, alert quiets, action note",
      purpose: "Lists the minimum test sequence for any future alert rule.",
      words: [
        ["normal baseline", "Measure normal process counts and rates during ordinary use."],
        [",", "Comma separates checklist items. It is not a shell character here."],
        ["trigger condition", "Create or simulate the condition the alert should detect in a controlled way."],
        ["alert fires", "Confirm the alert actually appears."],
        ["alert quiets", "Confirm the alert stops after the condition is gone."],
        ["action note", "The alert should tell the user what to inspect next, such as htop tree mode or process-count commands."]
      ],
      expected: "The user treats alert testing as part of the setup, not an optional afterthought.",
      fails: "If an alert cannot be tested safely, it should not be trusted as a serious protection."
    }
  ],
  terms: ["alert", "metric", "threshold", "fork rate", "false positive", "process", "nproc"]
});

insertSectionAfter("Safety Hardening: Alert Planning", {
  title: "Safety Hardening: Safe Kill Guidance",
  summary: "Contain runaway processes carefully with signal escalation and parent/child awareness.",
  sources: sourceRefs("security"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Teach process termination as a last-resort containment step. The user should inspect first, save work if possible, and understand what will be affected before sending a signal."
    },
    {
      type: "explain",
      title: "Killing is containment",
      text: "Killing a process may stop the immediate resource problem, but it does not explain why the process existed. The real fix is prevention, limits, corrected scripts, corrected service configs, or removing the unsafe trigger."
    },
    {
      type: "explain",
      title: "Signal escalation",
      text: "Signal escalation means starting with the least destructive stop request and escalating only if needed. SIGTERM asks a process to exit cleanly. SIGKILL forces it to stop and gives it no cleanup chance."
    },
    {
      type: "explain",
      title: "Parent versus child processes",
      text: "A child process may be only one symptom. A parent process may keep creating new children. If you kill only children, they may reappear. If you kill the parent, you may stop the source, but you may also close a terminal, service, browser, or desktop component."
    },
    {
      type: "explain",
      title: "User-scoped termination",
      text: "User-scoped termination means targeting processes owned by one account instead of the whole system. It is safer than broad matching, but it can still destroy that user's unsaved work."
    },
    {
      type: "warn",
      title: "Unsaved work warning",
      text: "Killing processes can destroy unsaved documents, interrupt updates, corrupt temporary work, or close the graphical session. Do not kill processes you do not understand unless the system is already in an emergency state and you accept the risk."
    }
  ],
  commands: [
    {
      label: "Ask one process to stop cleanly",
      sources: sourceRefs("security"),
      command: "kill -TERM PID",
      purpose: "Sends SIGTERM to one exact process ID. This asks the process to exit cleanly.",
      words: [
        ["kill", "Command that sends a signal to a process."],
        ["space after kill", "Separates the command from the signal option."],
        ["-TERM", "Signal option. Dash starts the option. TERM means terminate cleanly."],
        ["TERM", "Short name for SIGTERM."],
        ["space after -TERM", "Separates the signal from the target process ID."],
        ["PID", "Placeholder for the exact process ID number. Replace it with the real PID only after inspection."],
        ["kill -TERM PID", "Combined meaning: ask exactly one process to terminate cleanly."]
      ],
      expected: "If the process cooperates, it exits. Recheck with htop, ps, or pstree.",
      fails: "If the process ignores SIGTERM or immediately reappears, inspect the parent process before escalating."
    },
    {
      label: "Force one process to stop",
      sources: sourceRefs("security"),
      command: "kill -KILL PID",
      purpose: "Sends SIGKILL to one exact process ID. This forces the process to stop without cleanup.",
      words: [
        ["kill", "Command that sends a signal."],
        ["-KILL", "Signal option for SIGKILL. Dash starts the option. KILL means force stop."],
        ["KILL", "Short name for SIGKILL."],
        ["PID", "Exact process ID placeholder."],
        ["kill -KILL PID", "Combined meaning: force exactly one process to stop immediately."]
      ],
      expected: "The process disappears unless it is already gone, unkillable kernel work, or immediately respawned by a parent/service.",
      fails: "Use this only after SIGTERM fails or when the system is in emergency containment. Unsaved work in that process is likely lost."
    },
    {
      label: "Ask matching user processes to stop carefully",
      sources: sourceRefs("security"),
      command: "pkill -TERM -u USERNAME COMMAND",
      purpose: "Example pattern for asking matching processes owned by one user to stop. This can affect multiple processes.",
      words: [
        ["pkill", "Process-kill-by-match command. It can target more than one process."],
        ["-TERM", "Ask matched processes to terminate cleanly."],
        ["-u", "Match by user. Dash starts the option; u means user here."],
        ["USERNAME", "Placeholder for the exact account name."],
        ["COMMAND", "Placeholder for the process command name to match."],
        ["pkill -TERM -u USERNAME COMMAND", "Combined meaning: ask processes named COMMAND and owned by USERNAME to stop cleanly."]
      ],
      expected: "Matched processes receive SIGTERM. Only use after verifying USERNAME and COMMAND are specific enough.",
      fails: "If COMMAND is too broad, this can stop unrelated work. Prefer exact PID termination when unsure."
    },
    {
      label: "Recheck after containment",
      sources: sourceRefs("security"),
      command: "ps -u USERNAME --no-headers | wc -l",
      purpose: "Counts one user's processes again after containment to see whether process count dropped or keeps rising.",
      words: [
        ["ps", "Process status command."],
        ["-u", "Select by user."],
        ["USERNAME", "Exact user placeholder."],
        ["--no-headers", "Remove header row."],
        ["|", "Pipe output to the next command."],
        ["wc -l", "Count lines."],
        ["ps -u USERNAME --no-headers | wc -l", "Combined meaning: count USERNAME's process lines after attempted containment."]
      ],
      expected: "The count should stop rising or drop if containment worked.",
      fails: "If the count rises again, the parent, service, shell, script, or trigger still needs root-cause analysis."
    }
  ],
  terms: ["signal", "SIGTERM", "SIGKILL", "pkill", "PID", "PPID", "process tree", "runaway process"]
});

insertSectionAfter("Safety Hardening: Safe Kill Guidance", {
  title: "Safety Hardening: Parent Process And Root Cause",
  summary: "Trace PPID, process trees, sessions, services, shells, and configs to find what started runaway behavior.",
  sources: sourceRefs("security", "systemctlMan"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Move from containment to cause analysis. The user should identify what started the process explosion before changing limits, killing more processes, or editing service configs."
    },
    {
      type: "explain",
      title: "What PPID means",
      text: "PPID means parent process ID. A process has a PID, and many processes also have a PPID pointing to the process that started them. If many children share one PPID, that parent may be the launcher."
    },
    {
      type: "explain",
      title: "Process trees show relationships",
      text: "A process tree shows parent and child processes visually. This is often clearer than a flat list because it shows whether a shell, service, terminal, browser, or script is creating repeated child processes."
    },
    {
      type: "explain",
      title: "Sessions, services, and shells",
      text: "A session is a user's login or desktop context. A service is a background unit managed by systemd. A shell is a command interpreter. A runaway process may come from any of these, so the source matters before deciding on a fix."
    },
    {
      type: "explain",
      title: "Evidence to write down",
      text: "Write down the process name, PID, PPID, user, parent command, whether it is in a service or user session, and what action happened right before the issue started. This keeps troubleshooting factual."
    },
    {
      type: "warn",
      title: "Do not confuse symptom with cause",
      text: "A high process count is a symptom. Killing children may reduce the symptom temporarily. The cause may be a service restart loop, shell script, browser extension, scheduled job, bad command, or misconfigured limit."
    }
  ],
  commands: [
    {
      label: "Inspect one process by PID",
      sources: sourceRefs("security"),
      command: "ps -o pid,ppid,user,stat,comm,args -p PID",
      purpose: "Shows detailed information for one exact process ID, including its parent process ID and command arguments.",
      words: [
        ["ps", "Process status command."],
        ["-o", "Choose output columns. Dash starts the option; o means output format."],
        ["pid,ppid,user,stat,comm,args", "Comma-separated column list: process ID, parent process ID, user, state, command name, and arguments."],
        ["-p", "Select one process by PID. Dash starts the option; p means process ID."],
        ["PID", "Placeholder for the exact process ID number being investigated."],
        ["ps -o pid,ppid,user,stat,comm,args -p PID", "Combined meaning: show detailed selected columns for one process."]
      ],
      expected: "One row appears for that PID if it still exists. PPID shows the parent process ID.",
      fails: "If no row appears, the process may have exited. Use htop, ps, or logs to inspect the current parent/source."
    },
    {
      label: "Inspect the parent process",
      sources: sourceRefs("security"),
      command: "ps -o pid,ppid,user,stat,comm,args -p PPID",
      purpose: "Shows details for the parent process ID discovered from the child process.",
      words: [
        ["ps", "Process status command."],
        ["-o", "Choose columns."],
        ["pid", "Process ID column."],
        ["ppid", "Parent process ID column."],
        ["user", "Owner account column."],
        ["stat", "Process state column."],
        ["comm", "Command name column."],
        ["args", "Command arguments column."],
        ["-p PPID", "Select the parent process ID. PPID is a placeholder and must be replaced with the actual number."]
      ],
      expected: "The parent row helps reveal whether a shell, service, terminal, browser, script, or launcher started the child.",
      fails: "If the parent is gone, the child may be orphaned or adopted by another process. Use pstree and logs for more context."
    },
    {
      label: "Show user-level process tree",
      sources: sourceRefs("security"),
      command: "pstree -apu USERNAME",
      purpose: "Shows a process tree focused on one user, including arguments and process IDs.",
      words: [
        ["pstree", "Print processes as a tree."],
        ["-apu", "Combined options. Dash starts options. a shows arguments. p shows PIDs. u shows user changes or user information depending on output context."],
        ["USERNAME", "Placeholder for the exact user account being investigated."],
        ["pstree -apu USERNAME", "Combined meaning: show USERNAME's process tree with useful identifying details."]
      ],
      expected: "A tree appears for the user. Look for repeated branches, scripts, shells, or services creating many children.",
      fails: "If USERNAME is wrong or pstree is unavailable, use htop tree mode or ps commands instead."
    },
    {
      label: "Check whether a service is involved",
      sources: sourceRefs("systemctlMan", "security"),
      command: "systemctl status SERVICE",
      purpose: "Checks a named systemd service that may be starting or restarting the runaway process.",
      words: [
        ["systemctl", "Tool for controlling and inspecting systemd."],
        ["status", "Show service state and recent logs."],
        ["SERVICE", "Placeholder for the exact service name, such as a .service unit."],
        ["systemctl status SERVICE", "Combined meaning: show status and recent log context for SERVICE."]
      ],
      expected: "Status output shows whether the service is active, failed, restarting, or producing logs.",
      fails: "If the service name is wrong, systemctl reports it cannot find the unit. Verify the service name before changing anything."
    },
    {
      label: "Read recent logs for a suspected service",
      sources: sourceRefs("systemctlMan", "security"),
      command: "journalctl -u SERVICE -n 50",
      purpose: "Shows the last 50 journal log lines for a suspected systemd service.",
      words: [
        ["journalctl", "Reads systemd journal logs."],
        ["-u", "Filter logs by unit. Dash starts the option; u means unit."],
        ["SERVICE", "Placeholder for the exact service unit name."],
        ["-n 50", "Show the newest 50 lines. Dash starts the option; n means number of lines; 50 is the count."],
        ["journalctl -u SERVICE -n 50", "Combined meaning: show the latest 50 log lines for SERVICE."]
      ],
      expected: "Recent log lines may show restart loops, errors, commands, scripts, or configuration paths.",
      fails: "If logs are empty or unrelated, the runaway process may come from a user session, shell, cron-like job, browser, or another launcher."
    }
  ],
  terms: ["root cause", "PPID", "process tree", "session", "service", "shell", "journalctl", "runaway process"]
});

insertSectionAfter("Safety Hardening: Parent Process And Root Cause", {
  title: "Safety Hardening: Post-Incident Checklist",
  summary: "After containment, review limits, logs, shell access, service configs, package source, and whether the trigger should be removed or rewritten.",
  sources: sourceRefs("security", "systemctlMan", "pacman", "limitsConfMan", "shellsMan"),
  blocks: [
    {
      type: "goal",
      title: "Goal",
      text: "Turn a scary incident into a concrete repair checklist. The user should not stop at killing processes. They should find what allowed the incident and decide what must change."
    },
    {
      type: "explain",
      title: "Review limits",
      text: "Review temporary ulimit settings, PAM limits, and cgroup/systemd limits. Ask whether prevention failed because no limit existed, the limit was too high, or the limit did not apply to the session where the problem happened."
    },
    {
      type: "explain",
      title: "Review logs",
      text: "Logs can show restart loops, failed commands, service errors, repeated launches, or configuration paths. Logs are evidence. They should be read before editing random files."
    },
    {
      type: "explain",
      title: "Review shell access",
      text: "If the issue involved a user account or shell script, review login shell choices, restricted shell choices, and whether the account should have broad shell access at all. Do not lock out the administrator account while fixing this."
    },
    {
      type: "explain",
      title: "Review service configs",
      text: "A systemd service may restart a failing command repeatedly. Review the service file and drop-ins to see ExecStart, Restart, user, environment, and resource-control settings."
    },
    {
      type: "explain",
      title: "Review package source",
      text: "Find whether the command came from an official package, an AUR package, a manual download, a copied script, or a file the user wrote. The fix depends on where the unsafe behavior came from."
    },
    {
      type: "warn",
      title: "Remove or rewrite unsafe triggers",
      text: "If a command, service, script, extension, or config can recreate the incident, it should be disabled, removed, rewritten, or limited before the system is trusted again."
    }
  ],
  commands: [
    {
      label: "Review active nproc policy text",
      sources: sourceRefs("limitsConfMan"),
      command: "grep -n \"nproc\" /etc/security/limits.conf",
      purpose: "Checks whether PAM limits.conf contains process-count limit lines.",
      words: [
        ["grep", "Search text for matching lines."],
        ["-n", "Show line numbers. Dash starts the option; n means number/line number here."],
        ["\"nproc\"", "Quoted search text. The quotes group nproc as the exact text to search for."],
        ["/etc/security/limits.conf", "PAM limits configuration file being inspected."],
        ["grep -n \"nproc\" /etc/security/limits.conf", "Combined meaning: show line-numbered nproc rules in the PAM limits file."]
      ],
      expected: "Any nproc lines print with line numbers. Lines beginning with # are comments and are not active rules.",
      fails: "If nothing prints, no nproc text is present in that file. The system may still have other limits elsewhere."
    },
    {
      label: "Review a suspected service config",
      sources: sourceRefs("systemctlMan", "systemdUnitMan"),
      command: "systemctl cat SERVICE",
      purpose: "Prints the systemd unit file and drop-ins for a suspected service.",
      words: [
        ["systemctl", "Tool for inspecting and controlling systemd."],
        ["cat", "Show the unit file contents as systemd sees them."],
        ["SERVICE", "Placeholder for the exact service unit name."],
        ["systemctl cat SERVICE", "Combined meaning: print the service file and drop-in config for SERVICE."]
      ],
      expected: "The service configuration prints. Look for ExecStart, Restart, User, Environment, resource limits, and drop-in file paths.",
      fails: "If SERVICE is not found, verify the unit name with systemctl status or the process tree before editing anything."
    },
    {
      label: "Review recent service logs",
      sources: sourceRefs("systemctlMan"),
      command: "journalctl -u SERVICE -n 100",
      purpose: "Shows the last 100 log lines for a suspected service.",
      words: [
        ["journalctl", "Reads systemd journal logs."],
        ["-u", "Filter by unit. Dash starts the option; u means unit."],
        ["SERVICE", "Placeholder for the exact service unit name."],
        ["-n 100", "Show newest 100 lines. n means number of lines; 100 is the count."],
        ["journalctl -u SERVICE -n 100", "Combined meaning: show the latest 100 log lines for SERVICE."]
      ],
      expected: "Recent logs show service starts, stops, errors, restart loops, or useful context.",
      fails: "If logs are unrelated, the cause may be in a user shell/session, script, browser, or manually run command."
    },
    {
      label: "Find which package owns a command path",
      sources: sourceRefs("pacman"),
      command: "pacman -Qo /path/to/command",
      purpose: "Checks whether a file path belongs to an installed Arch package.",
      words: [
        ["pacman", "Arch package manager."],
        ["-Q", "Query installed package database. Dash starts the option; Q means query."],
        ["o", "Owner query option when combined as -Qo. It asks which package owns a file."],
        ["-Qo", "Combined option meaning query owner of a file."],
        ["/path/to/command", "Placeholder path. Replace with the exact command/script path found during investigation."],
        ["pacman -Qo /path/to/command", "Combined meaning: ask pacman which installed package owns this path."]
      ],
      expected: "pacman prints the owning package if the file belongs to an installed package.",
      fails: "If no package owns the file, it may be manually installed, generated, copied, from another package manager, or in a user directory."
    },
    {
      label: "Review valid login shells",
      sources: sourceRefs("shellsMan"),
      command: "cat /etc/shells",
      purpose: "Reviews valid login shells after an incident involving account restrictions or shell access.",
      words: [
        ["cat", "Print file contents."],
        ["/etc/shells", "File listing valid login shells."],
        ["cat /etc/shells", "Combined meaning: print the valid login shell list."]
      ],
      expected: "Known shell paths print. Use this to verify normal and restricted shell paths before changing accounts.",
      fails: "If a shell path is missing, do not set it as a login shell until the shell configuration is corrected."
    },
    {
      label: "Final decision checklist",
      sources: sourceRefs("security"),
      command: "keep, limit, disable, remove, or rewrite",
      purpose: "Names the final decision categories after investigation.",
      words: [
        ["keep", "Leave the command/config as-is only if it is understood and safe."],
        [",", "Comma separates choices in this checklist. It is not a shell command here."],
        ["limit", "Keep it but add resource, permission, or firewall limits."],
        ["disable", "Stop it from starting automatically while preserving the file/config for review."],
        ["remove", "Delete or uninstall the unsafe trigger when it is not needed."],
        ["rewrite", "Change the script/command/config so it cannot repeat the incident."],
        ["keep, limit, disable, remove, or rewrite", "Combined meaning: choose a clear repair action instead of pretending the incident is solved just because processes stopped."]
      ],
      expected: "The user chooses one explicit next action based on evidence.",
      fails: "If the cause is unknown, do not call the system fixed. Keep prevention limits and continue investigation."
    }
  ],
  terms: ["root cause", "limits.conf", "journalctl", "service config", "package source", "login shell", "restricted shell"]
});

const lessonList = document.querySelector("#lesson-list");
const sectionNav = document.querySelector("#section-nav");
const search = document.querySelector("#search");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const profileForm = document.querySelector("#profile-form");
const profileSummary = document.querySelector("#profile-summary");
const deviceForm = document.querySelector("#device-form");
const deviceSummary = document.querySelector("#device-summary");
const discoveryGuide = document.querySelector("#discovery-guide");
const wizardStage = document.querySelector("#wizard-stage");
const wizardCounter = document.querySelector("#wizard-counter");
const wizardPrev = document.querySelector("#wizard-prev");
const wizardNext = document.querySelector("#wizard-next");
const wizardUnderstand = document.querySelector("#wizard-understand");
const glossaryPanel = document.querySelector("#glossary-panel");
const dialog = document.querySelector("#term-dialog");
const closeDialog = document.querySelector("#close-dialog");
const termTitle = document.querySelector("#term-title");
const termBody = document.querySelector("#term-body");

const completed = new Set(JSON.parse(localStorage.getItem("completedLessons") || "[]"));
let setupProfile = JSON.parse(localStorage.getItem("setupProfile") || "{}");
let deviceMap = JSON.parse(localStorage.getItem("deviceMap") || "{}");
let safetyGates = JSON.parse(localStorage.getItem("safetyGates") || "{}");
let wizardIndex = Number(localStorage.getItem("wizardIndex") || "0");

const deviceFields = [
  {
    key: "currentOsDisk",
    label: "Current OS disk",
    kind: "whole-disk",
    placeholder: "/dev/nvme0n1",
    help: "The whole disk that currently holds the operating system, if one exists. Whole disks look like /dev/nvme0n1 or /dev/sda, not /dev/sda1."
  },
  {
    key: "targetDisk",
    label: "Target install disk",
    kind: "whole-disk",
    placeholder: "/dev/sdb",
    help: "The whole disk Arch will be installed onto. This is the most dangerous value. Formatting or partitioning the wrong target disk can erase the wrong data."
  },
  {
    key: "externalSsd",
    label: "External SSD / USB drive",
    kind: "whole-disk",
    placeholder: "/dev/sdb",
    help: "The whole external drive, if Arch is going onto an external SSD or USB drive. External drive names can change between boots."
  },
  {
    key: "efiPartition",
    label: "EFI partition",
    kind: "partition",
    placeholder: "/dev/sdb1",
    help: "The partition used for UEFI boot files. Partitions usually end in a number, like /dev/sda1 or /dev/nvme0n1p1."
  },
  {
    key: "rootPartition",
    label: "Root partition",
    kind: "partition",
    placeholder: "/dev/sdb2",
    help: "The partition that will become /, the main installed Arch filesystem."
  },
  {
    key: "rootUuid",
    label: "Root filesystem UUID",
    kind: "uuid",
    placeholder: "12345678-90ab-cdef-1234-567890abcdef",
    help: "The UUID printed by blkid for the Linux root filesystem. This is the value used in systemd-boot root=UUID= entries."
  },
  {
    key: "swapPartition",
    label: "Swap partition",
    kind: "partition",
    placeholder: "/dev/sdb3",
    help: "Optional partition for swap. Leave unknown or blank if you are not using a swap partition."
  },
  {
    key: "wifiDevice",
    label: "Wi-Fi device",
    placeholder: "wlan0",
    help: "The wireless device name used by iwctl. It may be wlan0, wlp2s0, or another name discovered with device list."
  },
  {
    key: "wifiName",
    label: "Wi-Fi network name",
    placeholder: "Home Network",
    help: "The exact Wi-Fi name, also called SSID. If it contains spaces, the rendered command must keep quotes around it."
  },
  {
    key: "username",
    label: "Normal username",
    placeholder: "ethan",
    help: "The non-root account name for daily use. This value should be typed exactly the same everywhere."
  },
  {
    key: "hostname",
    label: "Computer hostname",
    placeholder: "archbox",
    help: "The machine name written to /etc/hostname. Use a simple name with letters, numbers, and hyphens."
  }
];

const profileLabels = {
  guideDevice: {
    phone: "phone",
    tablet: "tablet",
    "second-computer": "second computer",
    "same-computer": "same computer",
    printed: "printed copy"
  },
  machineType: {
    "generic-pc": "generic PC",
    laptop: "laptop",
    mac: "Mac",
    vm: "virtual machine",
    other: "other or unsure"
  },
  currentEnvironment: {
    "arch-iso": "booted into the Arch ISO",
    windows: "Windows",
    macos: "macOS",
    linux: "Linux",
    unknown: "unknown"
  },
  installTarget: {
    "only-internal": "only internal SSD/disk",
    "second-internal": "separate second internal SSD/disk",
    external: "external SSD/USB drive",
    "same-existing": "same disk as an existing OS",
    "vm-disk": "virtual disk",
    unknown: "unknown"
  },
  eraseIntent: {
    yes: "target disk can be erased",
    "no-preserve": "existing data or OS must be preserved",
    unsure: "erase decision is unsure"
  },
  internalDriveCount: {
    one: "one internal drive",
    two: "two internal drives",
    "three-plus": "three or more internal drives",
    unknown: "unknown internal drive count"
  },
  externalDrive: {
    yes: "external drive connected",
    no: "no external drive connected",
    unknown: "external drive status unknown"
  },
  bootMode: {
    uefi: "UEFI",
    bios: "legacy BIOS",
    unknown: "boot mode unknown"
  },
  bootloaderPath: {
    "systemd-boot": "UEFI systemd-boot",
    "grub-uefi": "UEFI GRUB",
    "grub-bios": "legacy BIOS GRUB"
  },
  swapStrategy: {
    none: "no swap for now",
    "swap-partition": "swap partition",
    "swap-file": "swap file after install"
  },
  audioTarget: {
    internal: "internal speakers / microphone",
    "hdmi-displayport": "HDMI / DisplayPort audio",
    "usb-headset": "USB headset or USB audio",
    bluetooth: "Bluetooth audio",
    unknown: "audio target unknown"
  },
  networkPath: {
    ethernet: "Ethernet",
    wifi: "Wi-Fi",
    unknown: "network path unknown"
  }
};

function blockClass(type) {
  if (type === "warn") return "block warning";
  if (type === "checkpoint") return "block checkpoint";
  return "block";
}

function setupProfileCompleteEnough() {
  return Boolean(
    setupProfile.currentEnvironment &&
    setupProfile.installTarget &&
    setupProfile.eraseIntent &&
    setupProfile.bootMode &&
    setupProfile.networkPath
  );
}

function profileValue(field) {
  const value = setupProfile[field];
  if (field === "bootloaderPath" && !value) return "recommended for boot mode";
  if (field === "swapStrategy" && !value) return "no swap for now";
  if (field === "audioTarget" && !value) return "internal speakers / microphone";
  return profileLabels[field]?.[value] || "not answered";
}

function syncProfileForm() {
  if (!profileForm) return;
  for (const element of profileForm.elements) {
    if (!element.name) continue;
    element.value = setupProfile[element.name] || "";
  }
}

function getDeviceValue(key) {
  return deviceMap[key]?.value || "";
}

function getDeviceUnknown(key) {
  return Boolean(deviceMap[key]?.unknown);
}

function looksLikeWholeDisk(value) {
  return /^\/dev\/(sd[a-z]|vd[a-z]|xvd[a-z]|nvme\d+n\d+|mmcblk\d+)$/.test(value.trim());
}

function looksLikePartition(value) {
  return /^\/dev\/(sd[a-z]\d+|vd[a-z]\d+|xvd[a-z]\d+|nvme\d+n\d+p\d+|mmcblk\d+p\d+)$/.test(value.trim());
}

function looksLikeUuid(value) {
  return /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/.test(value.trim());
}

function diskIdentitySignature() {
  return JSON.stringify({
    currentOsDisk: getDeviceValue("currentOsDisk"),
    targetDisk: getDeviceValue("targetDisk"),
    efiPartition: getDeviceValue("efiPartition"),
    rootPartition: getDeviceValue("rootPartition"),
    swapPartition: getDeviceValue("swapPartition"),
    diskStrategy: activeDiskStrategy().key,
    swapStrategy: activeSwapStrategy().key,
    eraseIntent: setupProfile.eraseIntent,
    installTarget: setupProfile.installTarget
  });
}

function diskIdentityGateIssues() {
  const issues = [];
  if (!setupProfileCompleteEnough()) {
    issues.push("Complete the safety profile first.");
  }
  if (!diskStrategyAllowsDestructiveCommands()) {
    issues.push("The current disk strategy is not a full-erase path. Destructive partitioning and formatting commands stay hidden until the profile explicitly says the target disk can be erased.");
  }
  if (setupProfile.eraseIntent !== "yes") {
    issues.push("Disk-writing commands stay blocked unless the profile says the target disk can be erased. Preserve/unsure paths need a later, more specific preservation gate.");
  }
  if (getDeviceUnknown("targetDisk") || !getDeviceValue("targetDisk")) {
    issues.push("Target install disk is unknown.");
  } else if (!looksLikeWholeDisk(getDeviceValue("targetDisk"))) {
    issues.push("Target install disk must be a whole disk such as /dev/sda or /dev/nvme0n1.");
  }
  for (const key of ["efiPartition", "rootPartition"]) {
    const field = deviceFields.find((item) => item.key === key);
    if (getDeviceUnknown(key) || !getDeviceValue(key)) {
      issues.push(`${field.label} is unknown.`);
    } else if (!looksLikePartition(getDeviceValue(key))) {
      issues.push(`${field.label} must be a partition such as /dev/sda1 or /dev/nvme0n1p1.`);
    }
  }
  if (getDeviceValue("currentOsDisk") && getDeviceValue("targetDisk") && getDeviceValue("currentOsDisk") === getDeviceValue("targetDisk") && setupProfile.installTarget !== "same-existing") {
    issues.push("Current OS disk and target disk match, but the profile does not say this is a same-disk install.");
  }
  if (separateInternalDiskRequired()) {
    if (getDeviceUnknown("currentOsDisk") || !getDeviceValue("currentOsDisk")) {
      issues.push("Separate-internal-SSD installs require the current OS disk to be mapped so it can be compared against the target disk.");
    } else if (!looksLikeWholeDisk(getDeviceValue("currentOsDisk"))) {
      issues.push("Current OS disk must be a whole disk such as /dev/sda or /dev/nvme0n1.");
    } else if (getDeviceValue("targetDisk") && getDeviceValue("currentOsDisk") === getDeviceValue("targetDisk")) {
      issues.push("Separate-internal-SSD installs require the target disk to be different from the current OS disk.");
    }
  }
  if (activeSwapStrategy().key === "swap-partition") {
    if (getDeviceUnknown("swapPartition") || !getDeviceValue("swapPartition")) {
      issues.push("Swap partition strategy selected, but Swap partition is not mapped.");
    } else if (!looksLikePartition(getDeviceValue("swapPartition"))) {
      issues.push("Swap partition must be a partition path such as /dev/sda3 or /dev/nvme0n1p3.");
    }
  }
  return issues;
}

function diskIdentityGatePassed() {
  return safetyGates.diskIdentityConfirmed === true && safetyGates.diskIdentitySignature === diskIdentitySignature() && diskIdentityGateIssues().length === 0;
}

function bootloaderModeSignature() {
  return JSON.stringify({
    bootMode: setupProfile.bootMode,
    bootloaderPath: setupProfile.bootloaderPath || "",
    efiPartition: getDeviceValue("efiPartition"),
    targetDisk: getDeviceValue("targetDisk")
  });
}

function bootloaderModeGateIssues() {
  const issues = [];
  if (!setupProfile.bootMode || setupProfile.bootMode === "unknown") {
    issues.push("Boot mode is unknown. Confirm UEFI versus legacy BIOS before bootloader install commands.");
  }
  if (!activeBootloaderBranch() && setupProfile.bootMode && setupProfile.bootMode !== "unknown") {
    issues.push("Selected bootloader path does not match the selected boot mode.");
  }
  if (setupProfile.bootMode === "uefi") {
    if (getDeviceUnknown("efiPartition") || !getDeviceValue("efiPartition")) {
      issues.push("UEFI bootloader commands need the EFI partition mapped.");
    } else if (!looksLikePartition(getDeviceValue("efiPartition"))) {
      issues.push("EFI partition must be a partition path such as /dev/sda1 or /dev/nvme0n1p1.");
    }
  }
  if (setupProfile.bootMode === "bios") {
    if (getDeviceUnknown("targetDisk") || !getDeviceValue("targetDisk")) {
      issues.push("Legacy BIOS GRUB install needs the target whole disk mapped.");
    } else if (!looksLikeWholeDisk(getDeviceValue("targetDisk"))) {
      issues.push("Target disk must be a whole disk path such as /dev/sda or /dev/nvme0n1.");
    }
  }
  return issues;
}

function bootloaderModeGatePassed() {
  return safetyGates.bootloaderModeConfirmed === true && safetyGates.bootloaderModeSignature === bootloaderModeSignature() && bootloaderModeGateIssues().length === 0;
}

function lockoutSafetySignature() {
  return JSON.stringify({
    username: getDeviceValue("username"),
    installTarget: setupProfile.installTarget,
    currentEnvironment: setupProfile.currentEnvironment
  });
}

function lockoutSafetyGateIssues() {
  const issues = [];
  if (!setupProfile.currentEnvironment) {
    issues.push("Current environment is not answered. Access-changing commands need clear context.");
  }
  if (getDeviceUnknown("username") || !getDeviceValue("username")) {
    issues.push("Normal username is unknown. User and sudo commands should use the exact intended username.");
  }
  return issues;
}

function lockoutSafetyGatePassed() {
  return safetyGates.lockoutSafetyConfirmed === true && safetyGates.lockoutSafetySignature === lockoutSafetySignature() && lockoutSafetyGateIssues().length === 0;
}

function securityPrivacySignature() {
  return JSON.stringify({
    currentEnvironment: setupProfile.currentEnvironment,
    username: getDeviceValue("username")
  });
}

function securityPrivacyGateIssues() {
  const issues = [];
  if (!setupProfile.currentEnvironment) {
    issues.push("Current environment is not answered. Security and monitoring actions need clear system context.");
  }
  return issues;
}

function securityPrivacyGatePassed() {
  return safetyGates.securityPrivacyConfirmed === true && safetyGates.securityPrivacySignature === securityPrivacySignature() && securityPrivacyGateIssues().length === 0;
}

function renderDeviceForm() {
  deviceForm.innerHTML = deviceFields.map((field) => {
    const value = getDeviceValue(field.key);
    const unknown = getDeviceUnknown(field.key);
    const mismatch = deviceFieldMismatch(field);
    return `
      <section class="device-field ${mismatch ? "device-field-mismatch" : ""}">
        <label>
          <span class="device-field-title">${field.label}</span>
          <input type="text" name="${field.key}" value="${escapeHtml(value)}" placeholder="${escapeHtml(field.placeholder)}" ${unknown ? "disabled" : ""}>
        </label>
        <label class="unknown-row">
          <input type="checkbox" name="${field.key}__unknown" ${unknown ? "checked" : ""}>
          <span>I do not know this yet. Show me how to find it before I use commands that need it.</span>
        </label>
        <p class="device-field-help">${field.help}</p>
        ${mismatch ? `<p class="device-field-mismatch-note"><strong>Mismatch:</strong> ${escapeHtml(mismatch)}</p>` : ""}
      </section>
    `;
  }).join("");
}

function deviceFieldMismatch(field) {
  const value = getDeviceValue(field.key);
  if (!value || getDeviceUnknown(field.key)) return "";
  if (field.kind === "whole-disk" && looksLikePartition(value)) {
    return `${field.label} requires a whole disk, but ${value} looks like a partition. Use the parent disk, such as /dev/sda instead of /dev/sda1.`;
  }
  if (field.kind === "whole-disk" && !looksLikeWholeDisk(value)) {
    return `${field.label} requires a whole disk path such as /dev/sda, /dev/vda, /dev/nvme0n1, or /dev/mmcblk0.`;
  }
  if (field.kind === "partition" && looksLikeWholeDisk(value)) {
    return `${field.label} requires a partition, but ${value} looks like a whole disk. Use the numbered partition, such as /dev/sda1 or /dev/nvme0n1p1.`;
  }
  if (field.kind === "partition" && !looksLikePartition(value)) {
    return `${field.label} requires a partition path such as /dev/sda1, /dev/vda2, /dev/nvme0n1p1, or /dev/mmcblk0p1.`;
  }
  if (field.kind === "uuid" && !looksLikeUuid(value)) {
    return `${field.label} requires a UUID shaped like 12345678-90ab-cdef-1234-567890abcdef. Do not paste a device path here.`;
  }
  return "";
}

function deviceWarnings() {
  const warnings = [];
  const required = ["targetDisk", "efiPartition", "rootPartition"];
  for (const key of required) {
    const field = deviceFields.find((item) => item.key === key);
    if (getDeviceUnknown(key) || !getDeviceValue(key)) {
      warnings.push(`${field.label} is not known yet. Discovery must happen before final disk commands.`);
    }
  }

  for (const key of ["currentOsDisk", "targetDisk", "externalSsd"]) {
    const value = getDeviceValue(key);
    const field = deviceFields.find((item) => item.key === key);
    if (value && !looksLikeWholeDisk(value)) {
      warnings.push(deviceFieldMismatch(field) || `${field.label} should be a whole disk such as /dev/sda or /dev/nvme0n1. The value "${value}" does not look like a whole disk.`);
    }
  }

  for (const key of ["efiPartition", "rootPartition", "swapPartition"]) {
    const value = getDeviceValue(key);
    const field = deviceFields.find((item) => item.key === key);
    if (value && !looksLikePartition(value)) {
      warnings.push(deviceFieldMismatch(field) || `${field.label} should be a partition such as /dev/sda1 or /dev/nvme0n1p1. The value "${value}" does not look like a partition.`);
    }
  }
  if (getDeviceValue("rootUuid") && !looksLikeUuid(getDeviceValue("rootUuid"))) {
    warnings.push(deviceFieldMismatch(deviceFields.find((item) => item.key === "rootUuid")) || `Root filesystem UUID should look like 12345678-90ab-cdef-1234-567890abcdef. The value "${getDeviceValue("rootUuid")}" does not look like a UUID.`);
  }

  if (getDeviceValue("currentOsDisk") && getDeviceValue("targetDisk") && getDeviceValue("currentOsDisk") === getDeviceValue("targetDisk")) {
    warnings.push("Current OS disk and target install disk are the same. This may be intentional, but it is high risk and requires erase-vs-preserve confirmation.");
  }
  if (separateInternalDiskRequired() && (getDeviceUnknown("currentOsDisk") || !getDeviceValue("currentOsDisk"))) {
    warnings.push("Separate internal SSD path selected. Current OS disk must be mapped so the app can prove the target disk is not the existing OS disk.");
  }
  if (activeSwapStrategy().key === "swap-partition" && (getDeviceUnknown("swapPartition") || !getDeviceValue("swapPartition"))) {
    warnings.push("Swap partition selected. Swap partition must be mapped before mkswap or swapon commands belong in the path.");
  }
  if (activeSwapStrategy().key !== "swap-partition" && getDeviceValue("swapPartition")) {
    warnings.push("Swap partition value is filled, but the active swap strategy is not swap partition. The app will not show partition swap commands unless Swap strategy is set to Swap partition.");
  }

  if (getDeviceUnknown("wifiDevice") || !getDeviceValue("wifiDevice")) {
    warnings.push("Wi-Fi device is not known yet. The app cannot render the final iwctl station command verbatim.");
  }
  if (getDeviceUnknown("wifiName") || !getDeviceValue("wifiName")) {
    warnings.push("Wi-Fi network name is not known yet. The app cannot render the final Wi-Fi connect command verbatim.");
  }
  return warnings;
}

function renderWifiCommandPreview() {
  const wifiDevice = getDeviceValue("wifiDevice");
  const wifiName = getDeviceValue("wifiName");
  if (!wifiDevice || !wifiName || getDeviceUnknown("wifiDevice") || getDeviceUnknown("wifiName")) {
    return `
      <section class="profile-summary-card profile-danger">
        <h4>Wi-Fi command preview blocked</h4>
        <p>The final Wi-Fi command needs both a Wi-Fi device and a Wi-Fi network name. Until those are known, the app must not pretend the command is ready.</p>
      </section>
    `;
  }
  const rendered = `station ${wifiDevice} connect ${quoteForDoubleQuotedCommand(wifiName)}`;
  return `
    <section class="profile-summary-card profile-safe">
      <h4>Rendered Wi-Fi command</h4>
      <pre><code>${escapeHtml(rendered)}</code></pre>
      <p><code>station</code> tells iwctl to work with a Wi-Fi client device. <code>${escapeHtml(wifiDevice)}</code> is your Wi-Fi device. <code>connect</code> means join a network. <code>"${escapeHtml(wifiName)}"</code> is your exact Wi-Fi name. The quote characters keep the Wi-Fi name together, especially if it contains spaces.</p>
    </section>
  `;
}

function renderTargetDiskCommandPreview() {
  const targetDisk = getDeviceValue("targetDisk");
  if (!targetDisk || getDeviceUnknown("targetDisk")) {
    return `
      <section class="profile-summary-card profile-danger">
        <h4>Target disk command preview blocked</h4>
        <p>The app cannot personalize whole-disk examples until Target install disk is known. Keep examples like <code>/dev/sda</code> and <code>/dev/nvme0n1</code> as examples only, not values to copy.</p>
      </section>
    `;
  }
  if (!looksLikeWholeDisk(targetDisk)) {
    return `
      <section class="profile-summary-card profile-danger">
        <h4>Target disk command preview blocked</h4>
        <p><code>${escapeHtml(targetDisk)}</code> does not look like a whole disk. A whole disk looks like <code>/dev/sda</code>, <code>/dev/vda</code>, <code>/dev/nvme0n1</code>, or <code>/dev/mmcblk0</code>. Do not use a partition such as <code>/dev/sda1</code> where a whole disk is required.</p>
      </section>
    `;
  }
  return `
    <section class="profile-summary-card profile-safe">
      <h4>Rendered target disk examples</h4>
      <p>The app will now replace whole-disk examples such as <code>/dev/sda</code> and <code>/dev/nvme0n1</code> with your mapped target disk: <code>${escapeHtml(targetDisk)}</code>.</p>
      <pre><code>${escapeHtml(`cfdisk ${targetDisk}`)}</code></pre>
      <pre><code>${escapeHtml(`fdisk -l ${targetDisk}`)}</code></pre>
      <p><strong>Safety rule:</strong> this does not make disk-writing safe by itself. The Disk identity gate and Bootloader mode gate still decide whether destructive or bootloader commands can be copied.</p>
    </section>
  `;
}

function validMappedPartition(key) {
  const value = getDeviceValue(key);
  if (!value || getDeviceUnknown(key) || !looksLikePartition(value)) return null;
  return value;
}

function validRootUuid() {
  const value = getDeviceValue("rootUuid");
  if (!value || getDeviceUnknown("rootUuid") || !looksLikeUuid(value)) return null;
  return value;
}

function renderPartitionCommandPreview() {
  const efiPartition = validMappedPartition("efiPartition");
  const rootPartition = validMappedPartition("rootPartition");
  const swapPartition = validMappedPartition("swapPartition");
  const missing = [];
  if (!efiPartition) missing.push("EFI partition");
  if (!rootPartition) missing.push("Root partition");
  const useSwapPartition = activeSwapStrategy().key === "swap-partition";
  if (useSwapPartition && !swapPartition) missing.push("Swap partition");

  if (missing.length) {
    return `
      <section class="profile-summary-card profile-danger">
        <h4>Partition command preview blocked</h4>
        <p>The app cannot personalize partition examples until these required partition values are known and shaped like partition paths: ${missing.map(escapeHtml).join(", ")}. A partition looks like <code>/dev/sda1</code>, <code>/dev/nvme0n1p1</code>, or <code>/dev/mmcblk0p1</code>.</p>
      </section>
    `;
  }

  return `
    <section class="profile-summary-card profile-safe">
      <h4>Rendered partition examples</h4>
      <p>The app will now replace root and EFI partition examples with your mapped partitions. Swap partition commands are personalized only when Swap strategy is set to swap partition and a valid swap partition is entered.</p>
      <pre><code>${escapeHtml(`mkfs.fat -F 32 ${efiPartition}`)}</code></pre>
      <pre><code>${escapeHtml(`mkfs.ext4 ${rootPartition}`)}</code></pre>
      <pre><code>${escapeHtml(`mount ${rootPartition} /mnt`)}</code></pre>
      <pre><code>${escapeHtml(`mount ${efiPartition} /mnt/boot`)}</code></pre>
      ${useSwapPartition && swapPartition ? `<pre><code>${escapeHtml(`mkswap ${swapPartition}\nswapon ${swapPartition}`)}</code></pre>` : `<p><strong>Swap:</strong> active strategy is ${profileValue("swapStrategy")}, so partition swap commands are not rendered here.</p>`}
      <p><strong>Safety rule:</strong> these are still storage-changing paths. Formatting commands can erase the filesystem on the named partition. The Disk identity gate must still pass before destructive commands are usable.</p>
    </section>
  `;
}

function renderRootUuidPreview() {
  const rootPartition = validMappedPartition("rootPartition");
  const rootUuid = validRootUuid();
  if (!rootUuid) {
    return `
      <section class="profile-summary-card profile-danger">
        <h4>Root UUID preview blocked</h4>
        <p>The systemd-boot entry cannot be finalized until the Root filesystem UUID field is filled from <code>blkid -s UUID -o value ${escapeHtml(rootPartition || "/dev/nvme0n1p2")}</code>. Do not use the EFI partition UUID or swap UUID here.</p>
      </section>
    `;
  }
  return `
    <section class="profile-summary-card profile-safe">
      <h4>Rendered root UUID boot line</h4>
      <pre><code>${escapeHtml(`options root=UUID=${rootUuid} rw`)}</code></pre>
      <p><code>root=UUID=${escapeHtml(rootUuid)}</code> tells the kernel which filesystem becomes <code>/</code>. This value must match the Linux root filesystem discovered with blkid.</p>
    </section>
  `;
}

function renderDeviceSummary() {
  renderDeviceForm();
  const warnings = deviceWarnings();
  const knownRows = deviceFields.map((field) => {
    const value = getDeviceUnknown(field.key) ? "I do not know" : (getDeviceValue(field.key) || "blank");
    return `<li><strong>${field.label}:</strong> ${escapeHtml(value)}</li>`;
  }).join("");
  deviceSummary.innerHTML = `
    <section class="profile-summary-card ${warnings.length ? "profile-danger" : "profile-safe"}">
      <h4>Mapped values</h4>
      <ul>${knownRows}</ul>
    </section>
    <section class="profile-summary-card ${warnings.length ? "profile-danger" : "profile-safe"}">
      <h4>Mapping safety status</h4>
      ${warnings.length ? `<ul>${warnings.map((warning) => `<li>${escapeHtml(warning)}</li>`).join("")}</ul>` : "<p>Required values are filled in a plausible shape. Destructive commands still need a final safety gate and output verification before copying.</p>"}
    </section>
    ${renderWifiCommandPreview()}
    ${renderTargetDiskCommandPreview()}
    ${renderPartitionCommandPreview()}
    ${renderRootUuidPreview()}
  `;
  renderDiscoveryGuide();
}

function anyUnknownDeviceValues() {
  return deviceFields.some((field) => getDeviceUnknown(field.key));
}

function renderDiscoveryGuide() {
  if (!anyUnknownDeviceValues()) {
    discoveryGuide.innerHTML = "";
    return;
  }

  const showWindowsDiscovery = setupProfile.currentEnvironment === "windows" || setupProfile.currentEnvironment === "unknown" || !setupProfile.currentEnvironment;
  const showMacDiscovery = setupProfile.currentEnvironment === "macos" || setupProfile.machineType === "mac" || setupProfile.currentEnvironment === "unknown" || !setupProfile.currentEnvironment;
  const showUnknownEnvironmentDiscovery = setupProfile.currentEnvironment === "unknown" || !setupProfile.currentEnvironment;

  discoveryGuide.innerHTML = `
    ${showUnknownEnvironmentDiscovery ? `
    <section class="discovery-card">
      <div>
        <p class="eyebrow">Discovery path: unknown screen</p>
        <h4>First identify where you are, without changing anything</h4>
      </div>
      <p>
        Use this path when you do not know whether the target computer is in a browser, Windows, macOS, Linux,
        the Arch ISO, or firmware setup. This is observation only. Do not partition, format, erase, install,
        reset, restore, or accept prompts that change the disk.
      </p>
      <div class="discovery-grid">
        <div class="discovery-box">
          <strong>Question 1: do you see a web browser?</strong>
          <ul>
            <li>A browser usually has an address bar where websites or file paths appear.</li>
            <li>You may see tabs, back and forward buttons, or this walkthrough page.</li>
            <li>If you are only reading this guide in a browser, that browser is not proof of the target computer's install environment.</li>
            <li>Safe action: keep reading. Do not assume the Arch ISO is booted just because the guide is open.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Question 2: do you see a black or plain text terminal?</strong>
          <ul>
            <li>A terminal is a text screen where commands are typed after a prompt.</li>
            <li>The Arch ISO often shows a shell prompt such as <code>root@archiso ~ #</code>.</li>
            <li>The word <code>root</code> means the session has administrator-level power. On the Arch ISO this is normal, but it also means wrong disk commands can be dangerous.</li>
            <li>The word <code>archiso</code> is a strong clue that the temporary Arch ISO environment is running.</li>
            <li>The symbol <code>#</code> often means a root shell prompt. It is not a command by itself in this context.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Question 3: do you see Windows?</strong>
          <ul>
            <li>Windows usually has a Start menu, taskbar, File Explorer, Settings app, and drive letters such as <code>C:</code>.</li>
            <li><code>C:</code> is a Windows drive letter. It is not a Linux device name.</li>
            <li>If you see Windows, you are not in the Arch ISO yet.</li>
            <li>Safe action: use the Windows discovery card below for observation, then verify final Linux names later from the Arch ISO.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Question 4: do you see macOS?</strong>
          <ul>
            <li>macOS usually has a top menu bar, Apple menu, Finder, Dock, System Settings, and Disk Utility.</li>
            <li>macOS disk names such as <code>/dev/disk0</code> are macOS names. They are not Linux names.</li>
            <li>If you see macOS, you are not in the Arch ISO yet.</li>
            <li>Safe action: use the macOS discovery card below for observation, then verify final Linux names later from the Arch ISO.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Question 5: do you see another Linux desktop or terminal?</strong>
          <ul>
            <li>A Linux desktop may have a panel, app launcher, terminal app, and filesystem paths that begin with <code>/</code>.</li>
            <li>A Linux terminal may show a prompt ending in <code>$</code> for a normal user or <code>#</code> for root.</li>
            <li>The slash character <code>/</code> starts many Linux paths, such as <code>/home</code>, <code>/boot</code>, and <code>/dev</code>.</li>
            <li>If it is an installed Linux system, it may be using one of the disks you are trying to protect.</li>
            <li>Safe action: use only non-destructive listing commands until you know which disk is current OS storage and which disk is the target.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Question 6: do you see BIOS, UEFI, or a boot menu?</strong>
          <ul>
            <li>Firmware screens often say <code>BIOS</code>, <code>UEFI</code>, <code>Setup</code>, <code>Boot Menu</code>, <code>Boot Manager</code>, or show hardware settings.</li>
            <li>A boot menu lets you choose what device starts the computer, such as an internal SSD or the Arch USB installer.</li>
            <li>UEFI is modern firmware used by most current computers. Legacy BIOS is older firmware behavior.</li>
            <li>Safe action: choose the Arch USB only when you intend to boot the installer. Do not change Secure Boot, storage mode, TPM, or disk settings unless the guide has a specific step for your machine.</li>
          </ul>
        </div>
      </div>
      <section class="profile-summary-card profile-danger">
        <h4>Stop rule</h4>
        <p>
          If you cannot identify the environment, stop before disk commands. Keep Device Mapping as
          <strong>I do not know</strong>. The next safe step is observation: identify the screen, then use only
          the matching discovery path for Windows, macOS, Linux, Arch ISO, or firmware.
        </p>
      </section>
    </section>
    ` : ""}
    <section class="discovery-card">
      <div>
        <p class="eyebrow">Discovery path: Arch ISO / Linux</p>
        <h4>Find disk names without guessing</h4>
      </div>
      <p>
        Use this path when you are in the Arch ISO terminal or another Linux terminal. This command is non-destructive:
        it lists information. It does not partition, format, mount, erase, or install anything.
      </p>
      <pre><code>lsblk -o NAME,SIZE,TYPE,MODEL,TRAN,SERIAL,MOUNTPOINTS</code></pre>
      <div class="discovery-grid">
        <div class="discovery-box">
          <strong>Command, explained every time</strong>
          <ul>
            <li><code>lsblk</code> means list block devices. A block device is storage Linux can read in blocks, such as an SSD, hard drive, USB drive, or partition.</li>
            <li>The space after <code>lsblk</code> separates the command name from the next instruction.</li>
            <li><code>-o</code> is an option. The dash <code>-</code> means an option is starting. The letter <code>o</code> means output. Together, <code>-o</code> means choose which output columns to show.</li>
            <li>The space after <code>-o</code> separates the option from the column list.</li>
            <li><code>NAME,SIZE,TYPE,MODEL,TRAN,SERIAL,MOUNTPOINTS</code> is one comma-separated list of columns. The commas separate column names; do not add spaces inside this list.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Column meanings</strong>
          <ul>
            <li><code>NAME</code>: Linux's current name for the disk or partition, such as <code>sda</code>, <code>sdb</code>, or <code>nvme0n1</code>.</li>
            <li><code>SIZE</code>: capacity. Use this to compare against the advertised size of the internal or external SSD.</li>
            <li><code>TYPE</code>: <code>disk</code> means whole disk. <code>part</code> means partition inside a disk.</li>
            <li><code>MODEL</code>: hardware model name when Linux can read it.</li>
            <li><code>TRAN</code>: transport type, such as USB, SATA, or NVMe, when available.</li>
            <li><code>SERIAL</code>: device serial number when available. This can help identify two similar drives.</li>
            <li><code>MOUNTPOINTS</code>: where a filesystem is attached right now, such as <code>/</code>, <code>/boot</code>, <code>/home</code>, or <code>/mnt</code>.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>How to read the output safely</strong>
          <ul>
            <li>Find rows where <code>TYPE</code> is <code>disk</code>. Those are whole disks.</li>
            <li>Look under each disk for rows where <code>TYPE</code> is <code>part</code>. Those are partitions.</li>
            <li>Do not choose a disk by name alone. Names like <code>sda</code> and <code>sdb</code> can change.</li>
            <li>Compare multiple facts: size, model, transport, serial, and mountpoints.</li>
            <li>If a disk or partition has mountpoints for an existing OS, treat it as dangerous until you know exactly what it is.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>What to copy into Device Mapping</strong>
          <ul>
            <li>For a whole target disk, use a value like <code>/dev/sdb</code> or <code>/dev/nvme0n1</code>.</li>
            <li>For a partition, use a value like <code>/dev/sdb1</code> or <code>/dev/nvme0n1p1</code>.</li>
            <li>If you are not sure, keep the field marked <strong>I do not know</strong>.</li>
            <li>Do not continue to partitioning or formatting until the target disk is identified by more than one clue.</li>
          </ul>
        </div>
      </div>
      <section class="profile-summary-card profile-danger">
        <h4>Stop rule</h4>
        <p>If the output does not clearly prove which disk is the target, stop. The safe answer is not to guess. The next discovery step will add filesystem details with <code>lsblk -f</code>.</p>
      </section>
    </section>
    <section class="discovery-card">
      <div>
        <p class="eyebrow">Discovery path: filesystem view</p>
        <h4>Find filesystem clues without changing anything</h4>
      </div>
      <p>
        This second command is also non-destructive. It lists filesystem information already present on disks and partitions.
        It does not create, delete, format, mount, erase, or repair anything.
      </p>
      <pre><code>lsblk -f</code></pre>
      <div class="discovery-grid">
        <div class="discovery-box">
          <strong>Command, explained every time</strong>
          <ul>
            <li><code>lsblk</code> means list block devices. A block device is storage Linux can read in blocks, such as a disk, SSD, USB drive, or partition.</li>
            <li>The space after <code>lsblk</code> separates the command name from the option that follows it.</li>
            <li><code>-f</code> is an option. The dash <code>-</code> means an option is starting. The letter <code>f</code> means filesystem. Together, <code>-f</code> tells <code>lsblk</code> to show filesystem information.</li>
            <li><code>lsblk -f</code> means list block devices and include filesystem-related columns.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>What filesystem means here</strong>
          <ul>
            <li>A filesystem is the structure placed on a partition so files and folders can exist there.</li>
            <li>Examples include <code>ext4</code>, <code>vfat</code>, <code>btrfs</code>, <code>xfs</code>, <code>ntfs</code>, and <code>swap</code>.</li>
            <li>A partition can exist without a filesystem. That may show as a blank filesystem field.</li>
            <li>Seeing a filesystem does not mean it is safe to use. It may contain data that must be preserved.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Common columns you may see</strong>
          <ul>
            <li><code>NAME</code>: Linux's current name for the disk or partition.</li>
            <li><code>FSTYPE</code>: filesystem type. For example, <code>ext4</code> may be Linux data, <code>vfat</code> may be an EFI partition, and <code>ntfs</code> may be Windows data.</li>
            <li><code>FSVER</code>: filesystem version, if Linux can read it.</li>
            <li><code>LABEL</code>: human-readable filesystem label, if one exists.</li>
            <li><code>UUID</code>: filesystem universally unique identifier. This is a stable identifier for that filesystem.</li>
            <li><code>FSAVAIL</code>: available space inside the filesystem, when known.</li>
            <li><code>FSUSE%</code>: percentage of filesystem space used, when known.</li>
            <li><code>MOUNTPOINTS</code>: where the filesystem is currently attached, such as <code>/</code>, <code>/boot</code>, <code>/home</code>, or <code>/mnt</code>.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>How to use this safely</strong>
          <ul>
            <li>Use <code>FSTYPE</code> to recognize likely existing systems. <code>ntfs</code> often means Windows data. <code>apfs</code> may appear for Apple storage if supported. <code>ext4</code> or <code>btrfs</code> often means Linux data.</li>
            <li>Use <code>vfat</code> plus a small size from the first command as a clue for an EFI partition.</li>
            <li>Use <code>MOUNTPOINTS</code> to spot partitions currently in use. A mounted filesystem is not automatically safe to change.</li>
            <li>Use <code>UUID</code> later for stable boot or mount configuration, but do not choose a target disk from UUID alone.</li>
            <li>If the target is still unclear after this command, keep <strong>I do not know</strong> selected and continue discovery.</li>
          </ul>
        </div>
      </div>
      <section class="profile-summary-card profile-danger">
        <h4>Stop rule</h4>
        <p>If <code>lsblk -f</code> shows a filesystem that may contain data you care about, do not format it. Formatting creates a new filesystem and usually destroys the old file/folder structure on that partition.</p>
      </section>
    </section>
    <section class="discovery-card">
      <div>
        <p class="eyebrow">Discovery path: partition table view</p>
        <h4>Inspect partition tables without editing them</h4>
      </div>
      <p>
        This third command lists partition-table information. With <code>-l</code>, it is an inspection command.
        It does not open the interactive partition editor and it does not write changes by itself.
      </p>
      <pre><code>fdisk -l</code></pre>
      <div class="discovery-grid">
        <div class="discovery-box">
          <strong>Command, explained every time</strong>
          <ul>
            <li><code>fdisk</code> is a partition-table tool. A partition table is the map that tells the computer where partitions begin and end on a disk.</li>
            <li>The space after <code>fdisk</code> separates the command name from the option that follows it.</li>
            <li><code>-l</code> is an option. The dash <code>-</code> means an option is starting. The letter <code>l</code> means list. Together, <code>-l</code> means list partition tables and exit.</li>
            <li><code>fdisk -l</code> means show disk and partition-table information for detected disks. It is not the same as running interactive <code>fdisk /dev/sdX</code>.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Whole disk versus partition</strong>
          <ul>
            <li>A whole disk is the entire storage device, such as <code>/dev/sda</code>, <code>/dev/sdb</code>, or <code>/dev/nvme0n1</code>.</li>
            <li>A partition is one region inside a disk, such as <code>/dev/sda1</code>, <code>/dev/sdb2</code>, or <code>/dev/nvme0n1p1</code>.</li>
            <li>The number at the end of <code>/dev/sda1</code> means partition 1 on disk <code>/dev/sda</code>.</li>
            <li>The <code>p1</code> at the end of <code>/dev/nvme0n1p1</code> means partition 1 on NVMe disk <code>/dev/nvme0n1</code>. The letter <code>p</code> separates the disk name from the partition number.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Partition-table clues</strong>
          <ul>
            <li><code>Disklabel type: gpt</code> means the disk uses GPT, the modern partition-table format commonly used with UEFI.</li>
            <li><code>Disklabel type: dos</code> means the disk uses the older MBR-style partition table. The word <code>dos</code> here is a partition-table type label, not proof that MS-DOS is installed.</li>
            <li><code>Device</code> lines show partitions on a disk.</li>
            <li><code>Start</code> and <code>End</code> are sector positions. They show where a partition begins and ends on the disk.</li>
            <li><code>Size</code> helps identify whether a partition is small, like an EFI partition, or large, like an operating-system/data partition.</li>
            <li><code>Type</code> may describe partition purpose, such as EFI System, Linux filesystem, Linux swap, Microsoft basic data, or BIOS boot.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>How to use this safely</strong>
          <ul>
            <li>Use <code>fdisk -l</code> to confirm the partition layout you think you saw in <code>lsblk</code>.</li>
            <li>Use disk size and partition types as additional evidence, not as the only evidence.</li>
            <li>If the target disk uses GPT and legacy BIOS boot, a tiny BIOS boot partition may be needed for GRUB BIOS.</li>
            <li>If the target disk uses UEFI, a small EFI System Partition is commonly needed.</li>
            <li>Do not run interactive partitioning commands until you have confirmed the target disk and backup/preservation decision.</li>
          </ul>
        </div>
      </div>
      <section class="profile-summary-card profile-danger">
        <h4>Stop rule</h4>
        <p>If <code>fdisk -l</code> shows partitions that look like an existing Windows, macOS, Linux, recovery, EFI, or data layout, assume they may matter. Do not delete, resize, or format them until the preservation plan is explicit.</p>
      </section>
    </section>
    <section class="discovery-card">
      <div>
        <p class="eyebrow">Discovery path: filesystem identifiers</p>
        <h4>Read UUID and label clues without changing anything</h4>
      </div>
      <p>
        This fourth command prints block-device attributes such as filesystem type, label, and UUID.
        It is non-destructive: it reads metadata and prints it. It does not partition, format, mount, erase, or repair anything.
      </p>
      <pre><code>blkid</code></pre>
      <div class="discovery-grid">
        <div class="discovery-box">
          <strong>Command, explained every time</strong>
          <ul>
            <li><code>blkid</code> means block ID. It asks Linux to print identifying attributes for block devices and filesystems.</li>
            <li>There are no spaces, dashes, or extra options in this simple form. The whole command is just <code>blkid</code>.</li>
            <li>A block device is storage Linux can read in blocks, such as a disk, SSD, USB drive, or partition.</li>
            <li>An attribute is a named fact about a device or filesystem, such as <code>UUID=...</code>, <code>LABEL=...</code>, or <code>TYPE=...</code>.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Common output pieces</strong>
          <ul>
            <li><code>/dev/sda1:</code> is the device or partition being described. The colon <code>:</code> separates the device name from its attributes.</li>
            <li><code>UUID="..."</code> is a filesystem UUID. The letters <code>UUID</code> name the attribute. The equals sign <code>=</code> connects the name to the value. The quotes wrap the UUID value.</li>
            <li><code>LABEL="..."</code> is a human-readable filesystem label, if one exists.</li>
            <li><code>TYPE="ext4"</code>, <code>TYPE="vfat"</code>, <code>TYPE="ntfs"</code>, or <code>TYPE="swap"</code> describes the filesystem or swap type.</li>
            <li><code>PARTUUID="..."</code> identifies the partition itself from the partition table, which is different from the filesystem UUID inside the partition.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>How this helps later</strong>
          <ul>
            <li>UUIDs are useful for bootloader entries and <code>fstab</code> because device names like <code>/dev/sda</code> can change.</li>
            <li>A filesystem UUID identifies the filesystem that was created on a partition.</li>
            <li>A PARTUUID identifies the partition entry in the partition table.</li>
            <li>A label can help a human recognize a filesystem, but labels are optional and may be blank or duplicated.</li>
            <li>Filesystem type can help identify likely data. For example, <code>ntfs</code> may be Windows data, <code>vfat</code> may be EFI, and <code>ext4</code> may be Linux data.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>How to use this safely</strong>
          <ul>
            <li>Use <code>blkid</code> to confirm filesystem identifiers after you already understand the disk layout from <code>lsblk</code> and <code>fdisk -l</code>.</li>
            <li>Do not choose a disk from UUID alone. UUID proves an identifier, not the user's intention.</li>
            <li>If a partition has a UUID and a filesystem type, assume it may contain data until proven otherwise.</li>
            <li>Copy UUIDs carefully when a later bootloader or <code>fstab</code> page asks for them. One wrong character can make boot or mounting fail.</li>
            <li>If you cannot match a UUID back to the correct partition, keep the value marked <strong>I do not know</strong> and stop before destructive steps.</li>
          </ul>
        </div>
      </div>
      <section class="profile-summary-card profile-danger">
        <h4>Stop rule</h4>
        <p><code>blkid</code> can help identify filesystems, but it does not decide what is safe to erase. Safety still depends on matching multiple facts: device name, size, model, transport, serial, partition table, filesystem type, UUID, and mountpoints.</p>
      </section>
    </section>
    <section class="discovery-card">
      <div>
        <p class="eyebrow">Discovery path: existing OS disk</p>
        <h4>Find the disk that currently contains Windows, macOS, or Linux</h4>
      </div>
      <p>
        Use this path before any same-disk erase or preserve decision. The goal is to identify the parent whole disk that owns the existing operating-system partitions.
        This is observation only: do not partition, format, shrink, delete, mount for writing, or repair anything from this card.
      </p>
      <pre><code>lsblk -o NAME,SIZE,TYPE,FSTYPE,LABEL,MODEL,TRAN,SERIAL,MOUNTPOINTS</code></pre>
      <div class="discovery-grid">
        <div class="discovery-box">
          <strong>Existing OS clues</strong>
          <ul>
            <li>A small <code>vfat</code> partition with an EFI-related label or partition type is often an EFI System Partition.</li>
            <li><code>ntfs</code> partitions often belong to Windows. Large NTFS partitions may contain the Windows system, user files, games, or data.</li>
            <li><code>ext4</code>, <code>btrfs</code>, or <code>xfs</code> partitions may belong to an existing Linux install.</li>
            <li>Recovery partitions are common on Windows and some vendor systems. Treat them as preserve-until-proven-erase.</li>
            <li>Large mounted filesystems, especially mountpoints such as <code>/</code>, <code>/boot</code>, <code>/home</code>, or obvious data labels, are strong signs that the disk is currently in use.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>How to find the parent disk</strong>
          <ul>
            <li>First find the partition row with the existing OS clue.</li>
            <li>Then look upward in the tree to the parent row where <code>TYPE</code> is <code>disk</code>.</li>
            <li>The parent disk is the whole disk to record as <strong>Current OS disk</strong> in Device Mapping.</li>
            <li>For example, if <code>nvme0n1p3</code> is a large Windows or Linux partition, the parent whole disk is <code>/dev/nvme0n1</code>.</li>
            <li>For example, if <code>sda2</code> is a large NTFS partition, the parent whole disk is <code>/dev/sda</code>.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Cross-check before deciding</strong>
          <ul>
            <li>Compare disk capacity against the known size of the internal drive.</li>
            <li>Compare model and serial when Linux can read them.</li>
            <li>Check whether the disk has multiple OS-looking partitions: EFI, system/data, recovery, swap, or Linux root/home.</li>
            <li>If booted from the installed OS instead of the Arch ISO, <code>findmnt /</code> can show the currently running root filesystem. Its parent disk is the current OS disk.</li>
            <li>If the clues disagree, keep Current OS disk marked <strong>I do not know</strong> and stop before partitioning.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>What this means for same-disk installs</strong>
          <ul>
            <li>If Current OS disk and Target install disk are the same whole disk, this is a same-disk path.</li>
            <li>Same-disk erase means the old OS and data on that disk are expected to be destroyed.</li>
            <li>Same-disk preserve means the app must not show generic delete, resize, partition, or format commands yet.</li>
            <li>The next decision must be erase versus preserve before any partition command is treated as usable.</li>
          </ul>
        </div>
      </div>
      <section class="profile-summary-card profile-danger">
        <h4>Stop rule</h4>
        <p>If the disk contains EFI, Windows, macOS, Linux, recovery, home, or personal-data partitions and you are not intentionally erasing the whole disk, stop. The correct next step is an explicit preserve plan, not a generic partitioning command.</p>
      </section>
      <section class="profile-summary-card profile-danger">
        <h4>Stop and back up checkpoint</h4>
        <ul>
          <li>Stop before resizing any partition that contains an OS, home directory, recovery data, or personal files.</li>
          <li>Stop before deleting any partition whose purpose is not fully understood.</li>
          <li>Stop before formatting any partition that contains data you want to keep.</li>
          <li>Back up wanted files to storage outside the disk being changed before continuing.</li>
        </ul>
      </section>
    </section>
    ${showWindowsDiscovery ? `
    <section class="discovery-card">
      <div>
        <p class="eyebrow">Discovery path: Windows</p>
        <h4>Identify likely disks in Windows without guessing Linux names</h4>
      </div>
      <p>
        Use this path when the target computer is still running Windows or when you are using Windows to inspect an external SSD before booting the Arch ISO.
        This section is observational. It does not tell you to delete, format, shrink, or create partitions.
      </p>
      <div class="discovery-grid">
        <div class="discovery-box">
          <strong>Open Disk Management</strong>
          <ul>
            <li>Press the Windows key or open the Start menu.</li>
            <li>Type <code>Disk Management</code>. This is text you type into Windows search, not a Linux command.</li>
            <li>Open <strong>Create and format hard disk partitions</strong>. Despite the scary name, opening it only shows the tool. Do not click format, delete, shrink, or create unless the wizard later tells you exactly why.</li>
            <li>Disk Management is the Windows graphical tool that shows disks, partitions, sizes, and some partition labels.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Windows words you may see</strong>
          <ul>
            <li><code>Disk 0</code>, <code>Disk 1</code>, and similar names are Windows disk numbers. They are not Linux names.</li>
            <li><code>Basic</code> usually describes a normal Windows disk type.</li>
            <li><code>Online</code> means Windows can currently see the disk.</li>
            <li><code>EFI System Partition</code> is a small UEFI boot partition. It may be present on the Windows OS disk.</li>
            <li><code>NTFS</code> is a common Windows filesystem. Treat NTFS partitions as containing data unless you know otherwise.</li>
            <li><code>Recovery Partition</code> is usually Windows recovery data. Do not delete it unless you intentionally decided to erase the whole disk.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>How to identify an external SSD</strong>
          <ul>
            <li>Compare capacity. A 1 TB external SSD should appear close to that size.</li>
            <li>Look for a disk that appears or disappears when the external SSD is connected or disconnected. Do not disconnect a disk while writing to it.</li>
            <li>Look for labels, drive letters, or volume names that match the external drive.</li>
            <li>If the external drive is empty or new, it may show unallocated space. Unallocated means Windows does not currently show a normal partition there.</li>
            <li>Still verify the final Linux name later in the Arch ISO with <code>lsblk</code>. Windows cannot tell you that the disk will be <code>/dev/sda</code> or <code>/dev/sdb</code>.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Do not translate Windows names into Linux names</strong>
          <ul>
            <li><code>Disk 0</code> in Windows does not mean <code>/dev/sda</code> in Linux.</li>
            <li><code>Disk 1</code> in Windows does not guarantee <code>/dev/sdb</code> in Linux.</li>
            <li>Windows drive letters like <code>C:</code> and <code>D:</code> are not Linux disk names.</li>
            <li>Use Windows only to learn clues: capacity, internal/external role, partition layout, and labels.</li>
            <li>The final device mapping must be verified after booting the Arch ISO.</li>
          </ul>
        </div>
      </div>
      <section class="profile-summary-card profile-danger">
        <h4>Stop rule</h4>
        <p>If Windows shows partitions you want to keep, do not delete, format, or shrink them from this app's current path. Mark the relevant Device Mapping fields as <strong>I do not know</strong>, boot the Arch ISO when ready, and verify with the Linux discovery commands.</p>
      </section>
    </section>
    ` : ""}
    ${showMacDiscovery ? `
    <section class="discovery-card">
      <div>
        <p class="eyebrow">Discovery path: macOS</p>
        <h4>Identify likely disks in Disk Utility without guessing Linux names</h4>
      </div>
      <p>
        Use this path when the target computer is still running macOS or when you are using macOS to inspect an external SSD before booting the Arch ISO.
        This section is observational. It does not tell you to erase, partition, restore, or reformat anything in Disk Utility.
      </p>
      <div class="discovery-grid">
        <div class="discovery-box">
          <strong>Open Disk Utility safely</strong>
          <ul>
            <li>Open <strong>Disk Utility</strong> from Applications, Utilities, Spotlight, or Recovery.</li>
            <li>In Disk Utility, choose <strong>View</strong>, then <strong>Show All Devices</strong>. This matters because macOS may otherwise show volumes without the full device tree.</li>
            <li>The device tree means the nested list of physical disks, containers, and volumes.</li>
            <li>Do not click <strong>Erase</strong>, <strong>Partition</strong>, <strong>Restore</strong>, or <strong>First Aid</strong> from this discovery path. The goal is only to observe names, size, internal/external role, and layout.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>macOS words you may see</strong>
          <ul>
            <li><code>Internal</code> means built into the Mac. This may be the macOS system disk.</li>
            <li><code>External</code> means connected by USB, Thunderbolt, or another external path.</li>
            <li><code>APFS</code> is Apple's modern filesystem. Treat APFS containers and volumes as containing macOS data unless you know otherwise.</li>
            <li>An <code>APFS Container</code> can hold multiple volumes. The container is not the same thing as a Linux partition name.</li>
            <li><code>EFI</code> or an EFI partition is boot-related. Do not erase it unless the whole target disk is intentionally being erased.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Apple Silicon versus Intel Mac context</strong>
          <ul>
            <li><strong>Apple Silicon</strong> means Macs with Apple chips such as M1, M2, M3, or newer. Boot behavior and Linux support are different from older Intel Macs.</li>
            <li><strong>Intel Mac</strong> means Macs with Intel processors. These are closer to standard x86_64 PC boot behavior, but still need careful disk identification.</li>
            <li>This discovery page does not decide whether the Mac can boot the exact Arch path. It only helps identify disks safely.</li>
            <li>If you are unsure whether the Mac is Apple Silicon or Intel, use macOS <strong>About This Mac</strong> to read the chip/processor line. Do not infer it from disk names.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>External SSD clues</strong>
          <ul>
            <li>Compare capacity. A 500 GB or 1 TB external SSD should appear close to that size.</li>
            <li>Look for <code>External</code> in Disk Utility when the drive is connected.</li>
            <li>Look for a device that appears or disappears when the external SSD is connected or disconnected. Do not unplug a drive while macOS is writing to it.</li>
            <li>Look for model/vendor names that match the external SSD enclosure or drive.</li>
            <li>Still verify the final Linux name later in the Arch ISO with <code>lsblk</code>. macOS cannot tell you that the disk will be <code>/dev/sda</code>, <code>/dev/sdb</code>, or <code>/dev/nvme0n1</code>.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>Do not translate macOS names into Linux names</strong>
          <ul>
            <li><code>/dev/disk0</code> in macOS does not mean <code>/dev/sda</code> in Linux.</li>
            <li><code>/dev/disk1</code> in macOS does not guarantee <code>/dev/sdb</code> in Linux.</li>
            <li>macOS volume names are not Linux device names.</li>
            <li>Use macOS only to learn clues: internal/external role, capacity, model, APFS layout, EFI clues, and which drive is likely the target.</li>
            <li>The final Device Mapping values must be verified after booting the Arch ISO or Linux environment.</li>
          </ul>
        </div>
        <div class="discovery-box">
          <strong>What to write down</strong>
          <ul>
            <li>Mac type: Apple Silicon or Intel, if known.</li>
            <li>Likely internal disk capacity and model.</li>
            <li>Likely external SSD capacity and model.</li>
            <li>Whether the target disk is internal or external.</li>
            <li>Whether the target disk can be erased or must preserve data.</li>
          </ul>
        </div>
      </div>
      <section class="profile-summary-card profile-danger">
        <h4>Stop rule</h4>
        <p>If Disk Utility shows APFS, EFI, recovery, Time Machine, macOS, or personal-data volumes that you want to keep, do not erase, partition, or restore them from this path. Keep Device Mapping as <strong>I do not know</strong> until Linux discovery confirms the final device names.</p>
      </section>
    </section>
    ` : ""}
  `;
}

function profileWarnings() {
  const warnings = [];
  if (!setupProfileCompleteEnough()) {
    warnings.push("The profile is incomplete. The app must not show destructive disk commands as a copy/paste path yet.");
  }
  if (setupProfile.eraseIntent === "no-preserve") {
    warnings.push("Preserve mode selected. The wizard must stop before resizing, deleting, or formatting any partition until the exact preservation plan is known.");
  }
  if (setupProfile.eraseIntent === "unsure") {
    warnings.push("Erase decision is unsure. Stop before partitioning or formatting. The user must decide what data must survive.");
  }
  if (setupProfile.installTarget === "same-existing") {
    warnings.push("Same-disk install selected. This is high risk because the existing operating system may live on the target disk.");
  }
  if (setupProfile.installTarget === "external") {
    warnings.push("External target selected. Device names such as /dev/sda and /dev/sdb can change; verify by size, model, transport, serial, and mountpoints.");
  }
  if (setupProfile.bootMode === "unknown") {
    warnings.push("Boot mode is unknown. Do not choose a bootloader path until UEFI versus legacy BIOS is verified.");
  }
  return warnings;
}

function recommendedPath() {
  if (!setupProfileCompleteEnough()) {
    return "Complete the safety profile first. Default: do not partition, format, or install a bootloader yet.";
  }
  return scenarioPath().defaultPath;
}

const scenarioCatalog = {
  "mac-external": {
    label: "Mac + external SSD",
    defaultPath: "Default: use macOS only to identify likely internal and external disks, then boot the Arch ISO and verify the external SSD with Linux evidence before any erase or format command.",
    why: "This is default because macOS disk names do not translate into Linux device names, and an external SSD can appear differently after booting the ISO.",
    steps: [
      "In macOS, use Disk Utility only for observation: internal/external role, capacity, model, APFS layout, and EFI clues.",
      "Record whether the Mac is Apple Silicon or Intel. This affects boot expectations, but it does not identify Linux disk names.",
      "Boot the Arch ISO only when ready, then use lsblk evidence to map the final target disk.",
      "Do not erase APFS, EFI, recovery, Time Machine, or personal-data volumes unless the target disk is intentionally being wiped."
    ]
  },
  "windows-external": {
    label: "Windows host + external SSD",
    defaultPath: "Default: use Windows Disk Management only to observe disk capacity and partition clues, then boot the Arch ISO and verify the external SSD with lsblk before writing anything.",
    why: "This is default because Windows Disk 0/Disk 1 and drive letters like C: are not Linux device names.",
    steps: [
      "Use Disk Management to identify likely current OS disk and likely external disk by size, labels, and partition layout.",
      "Treat NTFS, EFI System Partition, Recovery Partition, and Windows volumes as preserve-until-proven-erase.",
      "Boot the Arch ISO, then verify the final target disk by NAME, SIZE, TYPE, MODEL, TRAN, SERIAL, and MOUNTPOINTS.",
      "Do not copy any /dev/sda-style command until the Linux name is verified inside the Arch ISO."
    ]
  },
  "linux-external": {
    label: "Linux host + external SSD",
    defaultPath: "Default: use non-destructive Linux discovery commands to separate the running OS disk from the external SSD, then use only the verified external disk as the target.",
    why: "This is default because internal NVMe storage often looks like /dev/nvme0n1 while external USB/SATA-style storage may look like /dev/sda or /dev/sdb, but names alone are never proof.",
    steps: [
      "Run lsblk evidence commands from the Linux environment or Arch ISO.",
      "Find the current OS disk by mountpoints such as /, /boot, /home, and by model/size.",
      "Find the external SSD by transport such as usb, capacity, model, serial, and whether it appears when connected.",
      "Keep destructive commands blocked until the target whole disk and target partitions are mapped exactly."
    ]
  },
  "arch-one-internal": {
    label: "Arch ISO + one internal disk",
    defaultPath: "Default: assume the one internal disk may be the only install target, but still verify by size, model, and mountpoints before erasing.",
    why: "This is default because a one-disk machine is simpler, but the disk may still contain Windows, macOS, Linux, recovery partitions, or personal data.",
    steps: [
      "Confirm the target computer is actually booted into the Arch ISO.",
      "Use lsblk evidence to identify the internal disk and any existing partitions.",
      "Choose erase only if the user intentionally wants the whole target disk wiped.",
      "If preserving anything, stop and use the same-disk preserve path instead."
    ]
  },
  "arch-two-internal": {
    label: "Arch ISO + two internal disks",
    defaultPath: "Default: identify the current OS disk and the separate target disk by evidence before any partitioning.",
    why: "This is default because two internal disks can look similar, and erasing the wrong internal SSD can destroy the existing OS or personal files.",
    steps: [
      "Use lsblk to list both whole disks and their partitions.",
      "Compare capacity, model, serial, transport, and mountpoints.",
      "Mark the current OS disk separately from the target install disk in Device Mapping.",
      "Do not format until the target disk is proven by more than one clue."
    ]
  },
  "same-disk-erase": {
    label: "Same internal disk, erase existing OS",
    defaultPath: "Default: require an explicit erase decision, exact target disk mapping, and a final disk identity gate before partitioning.",
    why: "This is default because same-disk erase intentionally destroys the existing OS/data on that disk.",
    steps: [
      "Confirm the user chose to erase the target disk.",
      "Identify the whole disk, not just a partition.",
      "Verify that all wanted data is backed up somewhere else.",
      "Only after confirmation should partitioning or formatting commands appear as usable commands."
    ]
  },
  "same-disk-preserve": {
    label: "Same internal disk, preserve existing OS/data",
    defaultPath: "Default: stop before resize, delete, or format actions until a preservation layout is explicitly planned.",
    why: "This is default because preserving an OS on the same disk is the highest beginner disk-layout risk.",
    steps: [
      "Identify the existing OS partitions, EFI partition, recovery partitions, and data partitions.",
      "Do not delete or format partitions just because they are old or unfamiliar.",
      "Decide whether space already exists for Arch or whether resizing is needed.",
      "Treat resizing and dual-boot layout as an advanced branch that needs extra validation."
    ]
  },
  "vm-disk": {
    label: "VM virtual disk",
    defaultPath: "Default: use the VM's virtual disk as the target only after confirming the VM has no attached host disk or passthrough disk that must be preserved.",
    why: "This is default because VM disks are usually safer for practice, but passthrough or shared storage can still risk real data.",
    steps: [
      "Confirm the install is inside a virtual machine.",
      "Confirm the listed disk size matches the virtual disk created for the VM.",
      "Do not choose shared folders, host-mounted disks, or passthrough disks as install targets.",
      "Continue with the normal Arch ISO path after the virtual disk is mapped."
    ]
  },
  "profile-incomplete": {
    label: "Profile incomplete",
    defaultPath: "Default: complete the safety profile and Device Mapping discovery before choosing any install path.",
    why: "This is default because the app cannot safely choose a disk, bootloader, or network path without the user's setup.",
    steps: [
      "Answer the current environment, install target, erase intent, boot mode, and network path questions.",
      "Mark unknown device names honestly instead of guessing.",
      "Use the matching discovery path for the current screen or operating system.",
      "Do not run destructive disk commands yet."
    ]
  }
};

function scenarioKey() {
  if (!setupProfileCompleteEnough()) return "profile-incomplete";
  if (setupProfile.installTarget === "vm-disk") return "vm-disk";
  if (setupProfile.installTarget === "external" && (setupProfile.machineType === "mac" || setupProfile.currentEnvironment === "macos")) return "mac-external";
  if (setupProfile.installTarget === "external" && setupProfile.currentEnvironment === "windows") return "windows-external";
  if (setupProfile.installTarget === "external" && setupProfile.currentEnvironment === "linux") return "linux-external";
  if (setupProfile.installTarget === "external" && setupProfile.currentEnvironment === "arch-iso") return "linux-external";
  if (setupProfile.installTarget === "same-existing" && setupProfile.eraseIntent === "yes") return "same-disk-erase";
  if (setupProfile.installTarget === "same-existing") return "same-disk-preserve";
  if (setupProfile.installTarget === "second-internal" || setupProfile.internalDriveCount === "two" || setupProfile.internalDriveCount === "three-plus") return "arch-two-internal";
  if (setupProfile.installTarget === "only-internal" && setupProfile.currentEnvironment === "arch-iso") return "arch-one-internal";
  return "profile-incomplete";
}

function scenarioPath() {
  return scenarioCatalog[scenarioKey()] || scenarioCatalog["profile-incomplete"];
}

function bootNetworkPathNotes() {
  const parts = [];
  if (setupProfile.bootMode === "uefi") {
    parts.push("Boot mode path: UEFI. Default bootloader path should be systemd-boot unless the user chooses GRUB for a specific reason.");
  } else if (setupProfile.bootMode === "bios") {
    parts.push("Boot mode path: legacy BIOS. Default bootloader path should be GRUB BIOS.");
  } else {
    parts.push("Boot mode path: unknown. Verify boot mode before bootloader commands.");
  }
  if (setupProfile.networkPath === "ethernet") {
    parts.push("Network path: Ethernet. Default is to test connectivity first, then continue.");
  } else if (setupProfile.networkPath === "wifi") {
    parts.push("Network path: Wi-Fi. Default is to use the ISO Wi-Fi walkthrough before package installation.");
  }
  return parts;
}

const profileDecisionCatalog = [
  {
    field: "guideDevice",
    title: "Guide device",
    defaultValue: "second-computer",
    whyDefault: "Default is a second screen because the target computer may reboot, lose networking, or be partitioned while the guide remains visible.",
    options: [
      ["second-computer", "Second computer", "Choose this when another laptop or desktop is available for reading the guide.", "Same-computer reading warnings are less central."],
      ["phone", "Phone", "Choose this when the guide is read from a phone beside the target machine.", "Large-screen assumptions are hidden."],
      ["tablet", "Tablet", "Choose this when the guide is read from a tablet beside the target machine.", "Same-computer reading warnings are less central."],
      ["same-computer", "Same computer", "Choose this only when the target computer can still display the guide safely.", "Second-device assumptions are hidden, but reboot/partition interruption warnings matter more."],
      ["printed", "Printed copy", "Choose this when commands are being read from paper.", "Clickable source and copy-button convenience are not the active reading path."]
    ]
  },
  {
    field: "machineType",
    title: "Machine type",
    defaultValue: "other",
    whyDefault: "Default is other/unsure until the user identifies whether this is a PC, laptop, Mac, or VM.",
    options: [
      ["other", "Other / unsure", "Choose this until the machine type is known.", "Model-specific assumptions are hidden."],
      ["generic-pc", "Generic PC", "Choose this for a normal desktop or tower PC.", "Laptop, Mac, and VM-specific assumptions are secondary."],
      ["laptop", "Laptop", "Choose this for portable PCs with built-in Wi-Fi, battery, touchpad, and often firmware-specific behavior.", "Desktop-only assumptions are secondary."],
      ["mac", "Mac", "Choose this for Apple hardware.", "Generic PC external-disk assumptions are adjusted for macOS/Apple disk clues."],
      ["vm", "Virtual machine", "Choose this when installing inside QEMU, VirtualBox, VMware, or another VM.", "Physical-disk assumptions are hidden unless passthrough storage is used."]
    ]
  },
  {
    field: "currentEnvironment",
    title: "Current environment",
    defaultValue: "unknown",
    whyDefault: "Default is unknown until the user says what screen or OS the target is currently running.",
    options: [
      ["unknown", "Unknown", "Choose this when the current screen/environment is not known.", "OS-specific discovery paths stay secondary."],
      ["arch-iso", "Booted into the Arch ISO", "Choose this when the target computer is already at the Arch live environment.", "Windows/macOS pre-boot discovery paths are hidden by default."],
      ["windows", "Windows", "Choose this when the target is currently in Windows.", "Linux/macOS disk naming assumptions are hidden."],
      ["macos", "macOS", "Choose this when the target is currently in macOS.", "Windows and generic Linux disk-management assumptions are hidden."],
      ["linux", "Linux", "Choose this when the target is currently in an installed Linux system.", "Windows/macOS discovery assumptions are hidden."]
    ]
  },
  {
    field: "installTarget",
    title: "Install target",
    defaultValue: "unknown",
    whyDefault: "Default is unknown until the user proves where Arch will be installed. Unknown keeps storage commands in discovery mode.",
    options: [
      ["unknown", "Unknown", "Choose this when the target disk is not proven yet.", "Destructive disk paths stay hidden."],
      ["only-internal", "Only internal SSD/disk", "Choose this when Arch will use the computer's internal disk and anything on that target can follow the selected erase/preserve decision.", "External and separate-second-disk paths are hidden."],
      ["second-internal", "Separate second internal SSD/disk", "Choose this when the current OS disk and Arch target disk are different internal disks.", "Same-disk assumptions are hidden."],
      ["external", "External SSD/USB drive", "Choose this when the install target is removable or externally attached storage.", "Internal-only disk assumptions are hidden."],
      ["same-existing", "Same disk as an existing OS", "Choose this when Arch shares or replaces a disk that already contains Windows, macOS, or Linux.", "Separate-disk shortcuts are hidden."],
      ["vm-disk", "Virtual disk", "Choose this for a VM virtual disk after confirming it is not host passthrough storage.", "Physical-disk host assumptions are hidden."]
    ]
  },
  {
    field: "eraseIntent",
    title: "Erase intent",
    defaultValue: "unsure",
    whyDefault: "Default is unsure because preserving data is safer than accidentally erasing it.",
    options: [
      ["unsure", "Unsure", "Choose this until the user knows what must survive.", "Partitioning and formatting stay hidden."],
      ["yes", "Yes, erase the target disk", "Choose this only when the target disk can be destroyed and backups are already handled.", "Preserve/manual storage paths are hidden from the normal flow."],
      ["no-preserve", "No, preserve existing data/OS", "Choose this when any OS, recovery partition, or personal data must survive.", "Whole-disk wipe commands stay hidden."]
    ]
  },
  {
    field: "bootMode",
    title: "Boot mode",
    defaultValue: "unknown",
    whyDefault: "Default is unknown until the ISO boot mode is verified from the machine, not guessed.",
    options: [
      ["unknown", "Unknown / not checked yet", "Choose this until UEFI versus legacy BIOS has been checked.", "Bootloader install commands stay hidden."],
      ["uefi", "UEFI", "Choose this when /sys/firmware/efi/efivars exists in the booted ISO.", "Legacy BIOS GRUB commands are hidden."],
      ["bios", "Legacy BIOS", "Choose this when the ISO booted without UEFI firmware variables.", "UEFI systemd-boot and GRUB UEFI commands are hidden."]
    ]
  },
  {
    field: "bootloaderPath",
    title: "Bootloader path",
    defaultValue: "",
    whyDefault: "Default follows boot mode: UEFI defaults to systemd-boot, legacy BIOS defaults to GRUB BIOS.",
    options: [
      ["", "Recommended for boot mode", "Choose this unless there is a specific reason to override the bootloader path.", "Nonmatching bootloader branches are hidden."],
      ["systemd-boot", "UEFI systemd-boot", "Choose this for the simple UEFI path.", "GRUB UEFI and BIOS GRUB branches are hidden."],
      ["grub-uefi", "UEFI GRUB", "Choose this when the user intentionally wants GRUB on UEFI.", "systemd-boot and BIOS GRUB branches are hidden."],
      ["grub-bios", "Legacy BIOS GRUB", "Choose this only for legacy BIOS mode.", "UEFI bootloader branches are hidden."]
    ]
  },
  {
    field: "networkPath",
    title: "Network path",
    defaultValue: "unknown",
    whyDefault: "Default is unknown until the user proves Ethernet or Wi-Fi with real interface evidence.",
    options: [
      ["unknown", "Unknown", "Choose this before the network hardware/path is known.", "Package installation should wait for connectivity tests."],
      ["ethernet", "Ethernet", "Choose this when a wired interface and cable are being used.", "Wi-Fi iwctl setup is hidden from the primary path."],
      ["wifi", "Wi-Fi", "Choose this when the machine must connect through wireless networking.", "Ethernet-only assumptions are hidden."]
    ]
  },
  {
    field: "internalDriveCount",
    title: "Internal drive count",
    defaultValue: "unknown",
    whyDefault: "Default is unknown until disk discovery proves how many internal drives exist.",
    options: [
      ["unknown", "Unknown", "Choose this before internal storage has been counted.", "Separate-disk and one-disk assumptions stay cautious."],
      ["one", "One", "Choose this when the machine has one internal disk.", "Separate-internal-SSD assumptions are hidden."],
      ["two", "Two", "Choose this when the machine has two internal disks.", "One-internal-disk shortcuts are hidden."],
      ["three-plus", "Three or more", "Choose this when there are at least three internal disks.", "Simple one-disk assumptions are hidden."]
    ]
  },
  {
    field: "externalDrive",
    title: "External drive",
    defaultValue: "unknown",
    whyDefault: "Default is unknown until attached USB/external storage is identified.",
    options: [
      ["unknown", "Unknown", "Choose this until external storage has been checked.", "External-disk assumptions stay cautious."],
      ["yes", "Yes", "Choose this when an external SSD, USB drive, or removable storage is connected.", "Internal-only assumptions are secondary."],
      ["no", "No", "Choose this when no external storage is connected besides the installer media.", "External target guidance is hidden unless install target says external."]
    ]
  },
  {
    field: "swapStrategy",
    title: "Swap strategy",
    defaultValue: "",
    whyDefault: "Default is no swap for now because it avoids extra partitioning during a beginner install.",
    options: [
      ["", "No swap for now", "Choose this for the simplest first install.", "Swap partition commands are hidden."],
      ["swap-partition", "Swap partition", "Choose this only when a specific swap partition is planned and mapped.", "No-swap and swap-file assumptions are not the active path."],
      ["swap-file", "Swap file after install", "Choose this when swap should be handled later inside the installed filesystem.", "Live ISO swap partition commands are hidden."]
    ]
  },
  {
    field: "audioTarget",
    title: "Audio target",
    defaultValue: "",
    whyDefault: "Default is internal audio because it is the simplest baseline before HDMI, USB, or Bluetooth layers.",
    options: [
      ["", "Internal speakers / microphone", "Choose this for built-in speakers and built-in microphone testing.", "HDMI, USB, and Bluetooth-specific troubleshooting are secondary."],
      ["hdmi-displayport", "HDMI / DisplayPort audio", "Choose this when sound should come through a monitor or TV.", "Internal-speaker assumptions are not the primary path."],
      ["usb-headset", "USB headset or USB audio", "Choose this for USB headsets, microphones, DACs, or audio interfaces.", "Internal and HDMI assumptions are not the primary path."],
      ["bluetooth", "Bluetooth audio", "Choose this only after the basic PipeWire stack works.", "Bluetooth-specific steps stay separate because they add pairing and radio state."],
      ["unknown", "Unknown / not checked yet", "Choose this until the target output/input device is known.", "Specific audio troubleshooting paths stay secondary."]
    ]
  },
  {
    field: "hyprland",
    title: "Install Hyprland",
    defaultValue: "none",
    whyDefault: "Default is no desktop environment to keep the base system installation clean and minimal.",
    options: [
      ["none", "No Desktop / CLI Only", "Choose this to install a minimal CLI-only system without any graphical desktop.", "Graphical Desktop, browser, and audio-specific configurations are hidden."],
      ["hyprland", "Yes, install Hyprland", "Choose this to install the modern Wayland-based Hyprland compositor.", "Xfce and LightDM-specific desktop paths are hidden."],
      ["xfce", "Xfce (X11)", "Choose this to install the traditional lightweight X11-based Xfce desktop.", "Hyprland and Wayland-specific desktop paths are hidden."]
    ]
  }
];

function optionMatchesSelected(optionValue, selectedValue, defaultValue) {
  return optionValue === selectedValue || (!selectedValue && optionValue === defaultValue);
}

function profileDecisionGuideTemplate() {
  return `
    <section class="profile-summary-card decision-guide-card">
      <h4>Decision guide and hidden-path review</h4>
      <p>Each decision has a default. The default is the safest beginner assumption for that decision, not proof that the machine matches it. After a choice is made, unrelated paths are hidden in the lessons by default, while the review lists below keep alternatives visible on purpose.</p>
      <div class="decision-guide-grid">
        ${profileDecisionCatalog.map((decision) => {
          const selectedValue = setupProfile[decision.field] ?? "";
          const selectedOption = decision.options.find(([value]) => optionMatchesSelected(value, selectedValue, decision.defaultValue)) || decision.options[0];
          const defaultOption = decision.options.find(([value]) => value === decision.defaultValue) || decision.options[0];
          return `
            <section class="decision-option-card">
              <h5>${escapeHtml(decision.title)}</h5>
              <p><strong>Active:</strong> ${escapeHtml(selectedOption[1])}${selectedValue ? "" : " (default while unset)"}</p>
              <p><strong>Default:</strong> ${escapeHtml(defaultOption[1])}. ${escapeHtml(decision.whyDefault)}</p>
              <p><strong>When to choose active option:</strong> ${escapeHtml(selectedOption[2])}</p>
              <p><strong>Hidden by this choice:</strong> ${escapeHtml(selectedOption[3])}</p>
              <details>
                <summary>Review all options</summary>
                <ul>
                  ${decision.options.map(([value, label, when, hidden]) => `
                    <li>
                      <strong>${escapeHtml(label)}${value === decision.defaultValue ? " (default)" : ""}:</strong>
                      ${escapeHtml(when)} Hidden path effect: ${escapeHtml(hidden)}
                    </li>
                  `).join("")}
                </ul>
              </details>
            </section>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function separateInternalDiskRequired() {
  return setupProfile.installTarget === "second-internal" || setupProfile.internalDriveCount === "two" || setupProfile.internalDriveCount === "three-plus";
}

function internalScenarioChoice() {
  const currentOsDisk = getDeviceValue("currentOsDisk");
  const targetDisk = getDeviceValue("targetDisk");
  const currentKnown = currentOsDisk && !getDeviceUnknown("currentOsDisk") && looksLikeWholeDisk(currentOsDisk);
  const targetKnown = targetDisk && !getDeviceUnknown("targetDisk") && looksLikeWholeDisk(targetDisk);
  if (!setupProfileCompleteEnough()) {
    return {
      status: "danger",
      title: "Internal disk scenario unknown",
      summary: "Complete the Safety Profile before deciding whether this is one internal disk, a separate internal target disk, or a same-disk install.",
      evidence: [
        "Install target is not fully described yet.",
        "Current OS disk and target disk cannot be compared yet.",
        "Storage commands should stay in discovery mode."
      ],
      required: [
        "Answer install target.",
        "Answer internal drive count.",
        "Map current OS disk and target disk when the install uses internal storage."
      ]
    };
  }
  if (setupProfile.installTarget === "vm-disk") {
    return {
      status: "ready",
      title: "VM disk scenario",
      summary: "Treat the VM virtual disk as the target only after confirming it is not host passthrough storage.",
      evidence: [
        `Target disk: ${targetKnown ? targetDisk : "not mapped yet"}.`,
        "Current OS disk comparison is less important than confirming no host disk is passed through.",
        "Disk size should match the virtual disk created for the VM."
      ],
      required: [
        "Map the VM target disk.",
        "Confirm the VM has no host disk passthrough target.",
        "Use VM disk size as one evidence point, not the only evidence point."
      ]
    };
  }
  if (setupProfile.installTarget === "external") {
    return {
      status: "ready",
      title: "External target scenario",
      summary: "The target is external, so the main risk is confusing the external SSD, installer USB, backup drive, or internal OS disk.",
      evidence: [
        `Current OS disk: ${currentKnown ? currentOsDisk : "not mapped yet"}.`,
        `External target disk: ${targetKnown ? targetDisk : "not mapped yet"}.`,
        "External disks can change names between boots or when plugged into a different port."
      ],
      required: [
        "Map current OS disk when visible.",
        "Map the external target disk by transport, model, serial, and size.",
        "Unplug unrelated external storage when possible."
      ]
    };
  }
  if (setupProfile.installTarget === "same-existing") {
    return {
      status: "danger",
      title: "Same internal disk scenario",
      summary: "The target disk may be the same disk that already contains an operating system. This is valid only when erase or preserve intent is explicit.",
      evidence: [
        `Current OS disk: ${currentKnown ? currentOsDisk : "not mapped yet"}.`,
        `Target disk: ${targetKnown ? targetDisk : "not mapped yet"}.`,
        currentKnown && targetKnown && currentOsDisk === targetDisk ? "Current OS disk and target disk match, as expected for a same-disk path." : "Current OS disk and target disk are not proven to be the same yet."
      ],
      required: [
        "Choose erase only if the existing OS/data on that disk can be destroyed.",
        "Choose preserve/manual if any partition, OS, or personal data must survive.",
        "Do not follow separate-SSD assumptions for a same-disk install."
      ]
    };
  }
  if (separateInternalDiskRequired()) {
    const separated = currentKnown && targetKnown && currentOsDisk !== targetDisk;
    return {
      status: separated ? "ready" : "danger",
      title: "Separate internal SSD scenario",
      summary: "Arch is intended for a different internal disk from the one that contains the current operating system.",
      evidence: [
        `Current OS disk: ${currentKnown ? currentOsDisk : "not mapped yet"}.`,
        `Target install disk: ${targetKnown ? targetDisk : "not mapped yet"}.`,
        separated ? "Checkpoint passed: target disk is not the current OS disk." : "Checkpoint not passed: the app cannot prove the target disk is separate from the current OS disk yet."
      ],
      required: [
        "Map the current OS disk as a whole disk.",
        "Map the target install disk as a whole disk.",
        "Confirm the two names are different and then verify size, model, serial, and mountpoints."
      ]
    };
  }
  return {
    status: setupProfile.eraseIntent === "yes" ? "danger" : "ready",
    title: "One internal disk scenario",
    summary: "The machine appears to have one internal install target. If that disk has an existing OS or data, erase versus preserve must be explicit.",
    evidence: [
      `Target disk: ${targetKnown ? targetDisk : "not mapped yet"}.`,
      "A one-disk machine can still contain Windows, macOS, Linux, recovery, EFI, or personal-data partitions.",
      setupProfile.eraseIntent === "yes" ? "Erase intent is selected, so this path can destroy the existing contents of the target disk." : "Preserve or unsure intent keeps destructive commands out of the normal path."
    ],
    required: [
      "Map the target disk by multiple clues.",
      "If keeping anything on the disk, use preserve/manual.",
      "If erasing, confirm backups exist before partitioning or formatting."
    ]
  };
}

function internalScenarioTemplate() {
  const scenario = internalScenarioChoice();
  return `
    <section class="profile-summary-card internal-scenario-card ${scenario.status === "danger" ? "profile-danger" : "profile-safe"}">
      <h4>Internal disk scenario check</h4>
      <p><strong>${scenario.title}:</strong> ${scenario.summary}</p>
      <div class="boot-path-grid">
        <div>
          <strong>Evidence now</strong>
          <ul>${scenario.evidence.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <strong>Required before storage commands</strong>
          <ul>${scenario.required.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
      <p><strong>KISS rule:</strong> a separate SSD install is only simpler if the target disk is proven to be different from the current OS disk.</p>
    </section>
  `;
}

const diskStrategyCatalog = {
  "profile-incomplete": {
    label: "Disk strategy unknown",
    status: "danger",
    allowsDestructive: false,
    visiblePath: "Observation only.",
    summary: "Complete the Safety Profile before treating partitioning or formatting as part of the install path.",
    steps: [
      "Answer where Arch will be installed.",
      "Answer whether the target disk can be erased.",
      "Map the target disk and target partitions from real discovery output."
    ],
    hidden: [
      "Partition editors are hidden from the normal path.",
      "mkfs and mkswap commands are hidden from the normal path.",
      "Mount commands remain examples until partition names are mapped."
    ]
  },
  "full-disk-wipe": {
    label: "Full target-disk erase",
    status: "ready",
    allowsDestructive: true,
    visiblePath: "Destructive storage commands may be shown, but copy remains blocked until the Disk identity gate passes.",
    summary: "Use this only when the selected target disk can be fully erased and the user accepts losing existing contents on that target.",
    steps: [
      "Identify the whole target disk by name, size, model, transport, serial, and mountpoints.",
      "Create or replace the partition layout for the selected boot mode.",
      "Format only the mapped target partitions.",
      "Mount root, then mount the boot partition if the boot mode needs one."
    ],
    hidden: [
      "Do not preserve existing OS partitions in this path.",
      "Do not format the current OS disk unless it is intentionally the erase target.",
      "Do not copy destructive commands before the Disk identity gate passes."
    ]
  },
  "vm-disk": {
    label: "VM virtual disk erase",
    status: "ready",
    allowsDestructive: true,
    visiblePath: "Destructive storage commands may be shown for the mapped virtual disk, still behind the Disk identity gate.",
    summary: "Use this for a VM disk after confirming there is no passthrough or host disk attached as the target.",
    steps: [
      "Confirm the target disk size matches the VM disk created for the test.",
      "Confirm no host passthrough disk is being used accidentally.",
      "Partition and format only the mapped VM disk.",
      "Use the VM boot mode to choose the matching boot partition layout."
    ],
    hidden: [
      "Do not assume every VM disk is safe if passthrough storage is configured.",
      "Do not use host-mounted/shared folders as install targets.",
      "Do not skip the Disk identity gate just because this is a VM."
    ]
  },
  "external-erase": {
    label: "External disk erase",
    status: "ready",
    allowsDestructive: true,
    visiblePath: "Destructive storage commands may be shown, but the app emphasizes external-disk name changes.",
    summary: "Use this only when the external SSD/USB drive is intentionally the erase target.",
    steps: [
      "Identify the external drive by transport, model, serial, and capacity.",
      "Unplug unrelated external drives if possible.",
      "Map the external whole disk and its target partitions.",
      "Format only the mapped external target partitions."
    ],
    hidden: [
      "Do not trust /dev/sda or /dev/sdb by name alone.",
      "Do not erase a backup drive or installer USB by mistake.",
      "Do not continue if the external disk name changes between boots without rechecking."
    ]
  },
  "same-disk-erase": {
    label: "Same disk erase",
    status: "danger",
    allowsDestructive: true,
    visiblePath: "Destructive storage commands may be shown only because the profile explicitly says erase.",
    summary: "This intentionally destroys the existing OS/data on the target disk. It is allowed only after explicit erase intent and exact disk mapping.",
    steps: [
      "Confirm wanted files are backed up elsewhere.",
      "Confirm the current OS disk and target disk are intentionally the same disk.",
      "Partition and format only after the Disk identity gate passes.",
      "Expect the previous OS on that disk to be gone."
    ],
    hidden: [
      "Do not use this path for dual boot.",
      "Do not use this path when preserve is selected.",
      "Do not treat recovery or EFI partitions as safe to delete unless the whole disk is intentionally being erased."
    ]
  },
  "preserve-manual": {
    label: "Preserve/manual layout",
    status: "danger",
    allowsDestructive: false,
    visiblePath: "Observation and mounting only. Destructive storage commands are hidden from the normal path.",
    summary: "Use this when existing data, an existing OS, or the erase decision must be preserved. A beginner should not resize, delete, or format from a generic example.",
    steps: [
      "Identify existing OS, EFI, recovery, and data partitions.",
      "Decide which exact partition, if any, is already empty and intended for Arch.",
      "Do not format anything that may contain data to keep.",
      "Use a later explicit preservation plan before resizing, deleting, or formatting."
    ],
    hidden: [
      "cfdisk is hidden because writing a partition table can destroy the existing layout.",
      "mkfs commands are hidden because formatting erases the named partition's existing filesystem.",
      "mkswap is hidden because it overwrites the selected partition for swap use."
    ]
  }
};

function activeDiskStrategy() {
  if (!setupProfileCompleteEnough()) return { key: "profile-incomplete", ...diskStrategyCatalog["profile-incomplete"] };
  if (setupProfile.eraseIntent !== "yes") return { key: "preserve-manual", ...diskStrategyCatalog["preserve-manual"] };
  if (setupProfile.installTarget === "vm-disk") return { key: "vm-disk", ...diskStrategyCatalog["vm-disk"] };
  if (setupProfile.installTarget === "external") return { key: "external-erase", ...diskStrategyCatalog["external-erase"] };
  if (setupProfile.installTarget === "same-existing") return { key: "same-disk-erase", ...diskStrategyCatalog["same-disk-erase"] };
  return { key: "full-disk-wipe", ...diskStrategyCatalog["full-disk-wipe"] };
}

function diskStrategyAllowsDestructiveCommands() {
  return activeDiskStrategy().allowsDestructive === true;
}

function sameDiskPathSelected() {
  return setupProfile.installTarget === "same-existing";
}

function sameDiskMappingProven() {
  const currentOsDisk = getDeviceValue("currentOsDisk");
  const targetDisk = getDeviceValue("targetDisk");
  const currentReady = currentOsDisk && !getDeviceUnknown("currentOsDisk") && looksLikeWholeDisk(currentOsDisk);
  const targetReady = targetDisk && !getDeviceUnknown("targetDisk") && looksLikeWholeDisk(targetDisk);
  return currentReady && targetReady && currentOsDisk === targetDisk;
}

function diskStrategyCommandVisible(section, command) {
  if (section.title !== "Disk Setup") return true;
  if (commandSafetyType(command) !== "disk-write") return true;
  if (sameDiskPathSelected()) return setupProfile.eraseIntent === "yes" && sameDiskMappingProven();
  return diskStrategyAllowsDestructiveCommands();
}

function diskStrategyTemplate() {
  const strategy = activeDiskStrategy();
  return `
    <section class="profile-summary-card disk-strategy-card ${strategy.status === "danger" ? "profile-danger" : "profile-safe"}">
      <h4>Active disk strategy</h4>
      <p><strong>${strategy.label}:</strong> ${strategy.summary}</p>
      <p><strong>Visible path:</strong> ${strategy.visiblePath}</p>
      <div class="boot-path-grid">
        <div>
          <strong>Current steps</strong>
          <ul>${strategy.steps.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <strong>Hidden or blocked</strong>
          <ul>${strategy.hidden.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
      <p><strong>KISS rule:</strong> Do not make a preserve/manual storage situation look like a full-disk wipe. Show destructive commands only when erase intent is explicit.</p>
    </section>
  `;
}

function sameDiskDecisionTemplate() {
  if (!sameDiskPathSelected()) return "";
  const currentOsDisk = getDeviceValue("currentOsDisk");
  const targetDisk = getDeviceValue("targetDisk");
  const currentReady = currentOsDisk && !getDeviceUnknown("currentOsDisk") && looksLikeWholeDisk(currentOsDisk);
  const targetReady = targetDisk && !getDeviceUnknown("targetDisk") && looksLikeWholeDisk(targetDisk);
  const sameDiskMapped = sameDiskMappingProven();
  const erase = setupProfile.eraseIntent === "yes";
  const preserve = setupProfile.eraseIntent === "no-preserve";
  const status = erase && sameDiskMapped ? "ready" : "danger";
  const decision = erase
    ? "Erase whole disk selected. This means the existing OS and files on the mapped target disk are expected to be removed."
    : preserve
      ? "Preserve selected. Generic partitioning, formatting, and wipe commands must stay blocked until a specific shrink/reuse plan exists."
      : "Erase decision is unsure. Stop before partitioning, formatting, shrinking, or deleting anything.";
  const allowed = erase
    ? [
        "Continue only after backups are confirmed outside this disk.",
        "Current OS disk and Target install disk should intentionally be the same whole disk.",
        "Use the normal full-disk erase flow only after the Disk identity gate passes."
      ]
    : [
        "Do not delete existing EFI, recovery, Windows, macOS, Linux, home, or data partitions.",
        "Do not use cfdisk, fdisk, parted, mkfs, mkswap, or wipefs from a generic example.",
        "Create a preservation plan that names the exact partitions to keep, shrink, reuse, or leave untouched."
      ];
  return `
    <section class="profile-summary-card ${status === "danger" ? "profile-danger" : "profile-safe"}">
      <h4>Same-disk erase versus preserve decision</h4>
      <p><strong>Decision:</strong> ${escapeHtml(decision)}</p>
      <ul>
        <li><strong>Current OS disk:</strong> ${escapeHtml(currentReady ? currentOsDisk : "not mapped as a whole disk yet")}</li>
        <li><strong>Target install disk:</strong> ${escapeHtml(targetReady ? targetDisk : "not mapped as a whole disk yet")}</li>
        <li><strong>Same disk proven:</strong> ${sameDiskMapped ? "yes" : "no"}</li>
      </ul>
      <div class="boot-path-grid">
        <div>
          <strong>${erase ? "Erase path requirements" : "Preserve/unsure requirements"}</strong>
          <ul>${allowed.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <strong>What remains blocked</strong>
          <ul>
            <li>Partition commands are not copy-ready until the decision and disk identity agree.</li>
            <li>Formatting commands are not copy-ready while preserve or unsure is selected.</li>
            <li>Recovery, EFI, and personal-data partitions are not safe to modify unless the whole disk erase path is intentional.</li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

function sameDiskErasePathTemplate() {
  if (!sameDiskPathSelected()) return "";
  const targetDisk = getDeviceValue("targetDisk");
  const currentOsDisk = getDeviceValue("currentOsDisk");
  const eraseReady = setupProfile.eraseIntent === "yes" && sameDiskMappingProven();
  const efiPartition = getDeviceValue("efiPartition") || "not mapped yet";
  const rootPartition = getDeviceValue("rootPartition") || "not mapped yet";
  const swapPartition = activeSwapStrategy().key === "swap-partition" ? (getDeviceValue("swapPartition") || "not mapped yet") : "not used by current swap strategy";
  if (!eraseReady) {
    return `
      <section class="profile-summary-card profile-danger">
        <h4>Same-disk whole-disk erase path blocked</h4>
        <p>The normal full-disk partitioning flow is blocked for this same-disk install until erase intent is <strong>target disk can be erased</strong> and Current OS disk equals Target install disk as the same mapped whole disk.</p>
        <p>This prevents a preserve or unsure path from looking like a wipe-and-reinstall path.</p>
      </section>
    `;
  }
  return `
    <section class="profile-summary-card profile-danger">
      <h4>Same-disk whole-disk erase path</h4>
      <p><strong>Data-loss warning:</strong> ${escapeHtml(targetDisk)} is both the Current OS disk and the Target install disk. The existing operating system, recovery layout, applications, user files, and partitions on this disk are expected to be removed by the full-disk erase flow.</p>
      <div class="boot-path-grid">
        <div>
          <strong>Route into the normal full-disk flow</strong>
          <ul>
            <li>Use the same partitioning, formatting, mounting, pacstrap, fstab, and bootloader lessons as a normal full target-disk erase.</li>
            <li>Use <code>cfdisk ${escapeHtml(targetDisk)}</code> only after the Disk identity gate passes.</li>
            <li>Create the boot-mode layout selected in the Safety Profile: UEFI uses an EFI System Partition; legacy BIOS uses the matching GRUB BIOS layout.</li>
            <li>Do not follow preserve, shrink, or dual-boot instructions in this erase path.</li>
          </ul>
        </div>
        <div>
          <strong>Mapped target values</strong>
          <ul>
            <li><strong>Whole disk to erase:</strong> ${escapeHtml(targetDisk)}</li>
            <li><strong>Current OS disk being erased:</strong> ${escapeHtml(currentOsDisk)}</li>
            <li><strong>EFI partition after partitioning:</strong> ${escapeHtml(efiPartition)}</li>
            <li><strong>Root partition after partitioning:</strong> ${escapeHtml(rootPartition)}</li>
            <li><strong>Swap partition:</strong> ${escapeHtml(swapPartition)}</li>
          </ul>
        </div>
      </div>
      <p><strong>Final stop check:</strong> continue only if wanted files are backed up somewhere outside ${escapeHtml(targetDisk)} and the user intends to remove the existing OS from this disk.</p>
    </section>
  `;
}

function sameDiskPreservePlanTemplate() {
  if (!sameDiskPathSelected() || setupProfile.eraseIntent === "yes") return "";
  const currentOsDisk = getDeviceValue("currentOsDisk");
  const targetDisk = getDeviceValue("targetDisk");
  const currentReady = currentOsDisk && !getDeviceUnknown("currentOsDisk") && looksLikeWholeDisk(currentOsDisk);
  const targetReady = targetDisk && !getDeviceUnknown("targetDisk") && looksLikeWholeDisk(targetDisk);
  const sameDiskMapped = sameDiskMappingProven();
  const preserve = setupProfile.eraseIntent === "no-preserve";
  return `
    <section class="profile-summary-card profile-danger">
      <h4>Same-disk preserve planning path</h4>
      <p><strong>${preserve ? "Preserve selected" : "Decision still unsure"}:</strong> destructive partitioning, formatting, wipe, and resize commands stay hidden. Preserving another OS is not the normal full-disk erase flow.</p>
      <ul>
        <li><strong>Current OS disk:</strong> ${escapeHtml(currentReady ? currentOsDisk : "not mapped as a whole disk yet")}</li>
        <li><strong>Target install disk:</strong> ${escapeHtml(targetReady ? targetDisk : "not mapped as a whole disk yet")}</li>
        <li><strong>Same disk proven:</strong> ${sameDiskMapped ? "yes" : "no"}</li>
      </ul>
      <div class="boot-path-grid">
        <div>
          <strong>Required before any preserve install</strong>
          <ul>
            <li>Back up important files somewhere outside the same physical disk.</li>
            <li>Identify the existing EFI, recovery, OS, home, and data partitions by size, filesystem, label, UUID, and mountpoints.</li>
            <li>Decide whether Arch will use already-free unallocated space or whether an existing partition must be shrunk first.</li>
            <li>Name the exact partition or free-space region intended for Arch root, and name every partition that must remain untouched.</li>
          </ul>
        </div>
        <div>
          <strong>Still blocked in this KISS path</strong>
          <ul>
            <li>No generic <code>cfdisk</code>, <code>fdisk</code>, <code>parted</code>, <code>mkfs</code>, <code>mkswap</code>, or <code>wipefs</code> commands are treated as usable.</li>
            <li>No resizing command is shown until a later explicit resize plan exists.</li>
            <li>No existing EFI, recovery, Windows, macOS, Linux, home, or personal-data partition should be changed from a generic example.</li>
          </ul>
        </div>
      </div>
      <p><strong>KISS rule:</strong> preserving another OS requires an exact partition plan. If the plan is not exact, stop and keep Device Mapping fields marked <strong>I do not know</strong>.</p>
      <section class="profile-summary-card profile-danger">
        <h4>Stop and back up checkpoint</h4>
        <ul>
          <li>Stop before resizing the existing OS partition unless the backup is complete and the shrink target is exact.</li>
          <li>Stop before deleting EFI, recovery, boot, home, data, Windows, macOS, or Linux partitions that may be needed later.</li>
          <li>Stop before formatting any partition unless it is the exact Arch target partition and all old contents can be lost.</li>
          <li>Backups must live outside the same physical disk. A backup on the disk being repartitioned is not enough.</li>
        </ul>
      </section>
    </section>
  `;
}

function partitionDecisionChoice() {
  const strategy = activeDiskStrategy();
  const targetDisk = getDeviceValue("targetDisk");
  const efiPartition = getDeviceValue("efiPartition");
  const rootPartition = getDeviceValue("rootPartition");
  const targetMapped = targetDisk && !getDeviceUnknown("targetDisk") && looksLikeWholeDisk(targetDisk);
  const efiMapped = efiPartition && !getDeviceUnknown("efiPartition") && looksLikePartition(efiPartition);
  const rootMapped = rootPartition && !getDeviceUnknown("rootPartition") && looksLikePartition(rootPartition);
  if (!setupProfileCompleteEnough()) {
    return {
      status: "danger",
      title: "Partition decision unknown",
      decision: "Stop before partitioning.",
      why: "The app cannot know whether to create partitions, reuse partitions, or preserve an existing layout until the Safety Profile is complete.",
      table: "Unknown until boot mode and install target are known.",
      layout: [
        "UEFI examples usually need a FAT32 EFI System Partition plus a Linux root partition.",
        "Legacy BIOS examples may use MBR, or GPT with a tiny BIOS boot partition for GRUB BIOS.",
        "Do not choose GPT or MBR from memory. Tie it to boot mode and the target layout."
      ],
      checks: [
        "Complete the profile.",
        "Map the target disk.",
        "Map the root and boot-related partitions before formatting or mounting."
      ]
    };
  }
  if (!strategy.allowsDestructive) {
    return {
      status: "danger",
      title: "Reuse or preserve planning",
      decision: "Do not repartition from the generic example path.",
      why: "Preserve/manual mode means something may need to survive. Reusing an existing partition may avoid changing the partition table, but formatting that partition still destroys its old filesystem contents.",
      table: "Keep the existing partition table unless an explicit preservation plan says otherwise.",
      layout: [
        "Existing EFI partitions may be reused for boot files only when the plan says that is safe.",
        "Existing empty Linux partitions may be reused as root only when the user accepts formatting that exact partition.",
        "Existing Windows, macOS, Linux, recovery, or personal-data partitions should be treated as preserve-until-proven-erase."
      ],
      checks: [
        "Back up anything that matters before resizing, deleting, or formatting.",
        "Identify each partition's purpose from filesystem, size, label, mountpoints, and OS clues.",
        "Stop if the intended root, EFI, or swap partition is not exact."
      ]
    };
  }
  if (setupProfile.bootMode === "bios") {
    return {
      status: targetMapped && rootMapped ? "ready" : "danger",
      title: "Legacy BIOS partition path",
      decision: "Partitioning is needed if the target disk is being erased or lacks a BIOS-bootable layout.",
      why: "Legacy BIOS GRUB does not use an EFI System Partition as its boot mechanism. With MBR, GRUB can install to the disk boot area. With GPT, GRUB BIOS normally needs a tiny BIOS boot partition.",
      table: "Beginner BIOS path may use MBR for simplicity, or GPT plus a BIOS boot partition when GPT is required.",
      layout: [
        "BIOS + MBR example: one Linux root partition, optional swap.",
        "BIOS + GPT example: tiny BIOS boot partition, Linux root partition, optional swap.",
        "Do not create an EFI System Partition just because a UEFI example did."
      ],
      checks: [
        `Target disk mapped: ${targetMapped ? targetDisk : "not ready"}.`,
        `Root partition mapped: ${rootMapped ? rootPartition : "not ready"}.`,
        "Use the whole disk for BIOS GRUB install later, not a partition path."
      ]
    };
  }
  return {
    status: targetMapped && efiMapped && rootMapped ? "ready" : "danger",
    title: "UEFI partition path",
    decision: "Partitioning is needed if the target disk is being erased or lacks an EFI System Partition plus a Linux root partition.",
    why: "UEFI firmware reads bootloader files from a FAT EFI System Partition. Arch still needs a Linux root filesystem for the installed system.",
    table: "Use GPT for the normal UEFI beginner path.",
    layout: [
      "UEFI separate/full-erase example: EFI System Partition, Linux root partition, optional swap.",
      "UEFI same-disk erase example: rebuild the same disk only after accepting that old OS/data will be removed.",
      "UEFI preserve/manual example: reuse only the exact partitions chosen by the preservation plan."
    ],
    checks: [
      `Target disk mapped: ${targetMapped ? targetDisk : "not ready"}.`,
      `EFI partition mapped: ${efiMapped ? efiPartition : "not ready"}.`,
      `Root partition mapped: ${rootMapped ? rootPartition : "not ready"}.`
    ]
  };
}

function partitionDecisionTemplate() {
  const decision = partitionDecisionChoice();
  return `
    <section class="profile-summary-card partition-decision-card ${decision.status === "danger" ? "profile-danger" : "profile-safe"}">
      <h4>Partition-if-necessary decision</h4>
      <p><strong>${decision.title}:</strong> ${decision.decision}</p>
      <p><strong>Why:</strong> ${decision.why}</p>
      <p><strong>Partition table rule:</strong> ${decision.table}</p>
      <div class="boot-path-grid">
        <div>
          <strong>Safe layout examples</strong>
          <ul>${decision.layout.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <strong>Do not continue until</strong>
          <ul>${decision.checks.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
      <p><strong>Do not guess:</strong> if disk identity, partition purpose, or preservation goals are unclear, stop and back up before running partition, format, or resize commands.</p>
    </section>
  `;
}

function separateSsdPartitionPlanTemplate() {
  if (!separateInternalDiskRequired()) return "";
  const currentOsDisk = getDeviceValue("currentOsDisk");
  const targetDisk = getDeviceValue("targetDisk");
  const targetReady = targetDisk && !getDeviceUnknown("targetDisk") && looksLikeWholeDisk(targetDisk);
  const currentReady = currentOsDisk && !getDeviceUnknown("currentOsDisk") && looksLikeWholeDisk(currentOsDisk);
  const separated = currentReady && targetReady && currentOsDisk !== targetDisk;
  const efiPartition = getDeviceValue("efiPartition") || "EFI partition not mapped";
  const rootPartition = getDeviceValue("rootPartition") || "root partition not mapped";
  const swapPartition = getDeviceValue("swapPartition") || "swap partition not mapped";
  const useSwapPartition = activeSwapStrategy().key === "swap-partition";
  const uefiLayout = [
    `Partition table: GPT on ${targetReady ? targetDisk : "the mapped separate target SSD"}.`,
    `EFI System Partition: ${efiPartition}. Suggested beginner size: about 512 MiB to 1 GiB. Format later as FAT32 and mount at /mnt/boot for the simple UEFI path.`,
    `Linux root partition: ${rootPartition}. Use the remaining main space for Arch's / filesystem unless a separate /home plan is intentionally added later.`,
    useSwapPartition ? `Swap partition: ${swapPartition}. Use only if Swap strategy is set to swap partition; otherwise skip partition swap commands.` : "Swap: current strategy does not require a swap partition, so do not create one just because an example mentions swap."
  ];
  const biosLayout = [
    "Partition table: MBR is the simplest beginner BIOS option on a fully erased separate SSD. GPT can also work, but GRUB BIOS on GPT normally needs a tiny BIOS boot partition.",
    "BIOS boot partition: only for legacy BIOS + GPT. It is tiny, unformatted, and different from an EFI System Partition.",
    `Linux root partition: ${rootPartition}. This is the filesystem mounted at /mnt before pacstrap.`,
    useSwapPartition ? `Swap partition: ${swapPartition}. Optional, and only used when the swap-partition strategy is selected.` : "Swap: skip a swap partition unless the active swap strategy says to use one."
  ];
  const layout = setupProfile.bootMode === "bios" ? biosLayout : uefiLayout;
  return `
    <section class="profile-summary-card ${separated ? "profile-safe" : "profile-danger"}">
      <h4>Separate SSD partition plan</h4>
      <p><strong>Target:</strong> ${targetReady ? escapeHtml(targetDisk) : "not mapped as a whole disk yet"}. <strong>Current OS disk:</strong> ${currentReady ? escapeHtml(currentOsDisk) : "not mapped as a whole disk yet"}.</p>
      <p>${separated ? "The target and current OS disk are different mapped whole disks. Partitioning still requires the Disk identity gate before copy-ready destructive commands." : "Do not partition yet. The app must first prove the target SSD is a different whole disk from the current OS disk."}</p>
      <div class="boot-path-grid">
        <div>
          <strong>${setupProfile.bootMode === "bios" ? "Legacy BIOS layout" : "UEFI layout"}</strong>
          <ul>${layout.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <strong>Do not mix boot layouts</strong>
          <ul>
            <li>UEFI uses an EFI System Partition; legacy BIOS GRUB does not boot from an ESP.</li>
            <li>Legacy BIOS with GPT may need a BIOS boot partition; UEFI does not use that partition.</li>
            <li>Do not create, delete, or write the partition table until target disk identity is proven by name, size, model, serial, and mountpoints.</li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

function separateSsdFormatMountTemplate() {
  if (!separateInternalDiskRequired()) return "";
  const currentOsDisk = getDeviceValue("currentOsDisk");
  const targetDisk = getDeviceValue("targetDisk");
  const currentReady = currentOsDisk && !getDeviceUnknown("currentOsDisk") && looksLikeWholeDisk(currentOsDisk);
  const targetReady = targetDisk && !getDeviceUnknown("targetDisk") && looksLikeWholeDisk(targetDisk);
  const separated = currentReady && targetReady && currentOsDisk !== targetDisk;
  const efiPartition = validMappedPartition("efiPartition");
  const rootPartition = validMappedPartition("rootPartition");
  const swapPartition = validMappedPartition("swapPartition");
  const useSwapPartition = activeSwapStrategy().key === "swap-partition";
  const uefi = setupProfile.bootMode !== "bios";
  const missing = [];
  if (!separated) missing.push("current OS disk and target SSD must be mapped as different whole disks");
  if (uefi && !efiPartition) missing.push("EFI partition");
  if (!rootPartition) missing.push("root partition");
  if (useSwapPartition && !swapPartition) missing.push("swap partition");
  if (missing.length) {
    return `
      <section class="profile-summary-card profile-danger">
        <h4>Separate SSD format/mount path blocked</h4>
        <p>The app cannot render the separate-SSD format and mount path until these values are proven: ${missing.map(escapeHtml).join(", ")}.</p>
        <p>Formatting commands erase the filesystem on the named partition. Keep this blocked until every target partition name is exact.</p>
      </section>
    `;
  }
  const formatCommands = [];
  if (uefi) formatCommands.push({ command: `mkfs.fat -F 32 ${efiPartition}`, effect: `Erases and creates a FAT32 filesystem on the mapped EFI partition ${efiPartition}.` });
  formatCommands.push({ command: `mkfs.ext4 ${rootPartition}`, effect: `Erases and creates an ext4 filesystem on the mapped Linux root partition ${rootPartition}.` });
  if (useSwapPartition) formatCommands.push({ command: `mkswap ${swapPartition}`, effect: `Erases and initializes the mapped swap partition ${swapPartition} for swap use.` });
  const mountCommands = [
    { command: `mount ${rootPartition} /mnt`, effect: `Attaches the mapped root partition ${rootPartition} at /mnt for pacstrap.` }
  ];
  if (uefi) {
    mountCommands.push({ command: "mkdir -p /mnt/boot", effect: "Creates the boot mount directory inside the mounted target system." });
    mountCommands.push({ command: `mount ${efiPartition} /mnt/boot`, effect: `Attaches the mapped EFI partition ${efiPartition} at /mnt/boot for the simple UEFI bootloader path.` });
  }
  if (useSwapPartition) mountCommands.push({ command: `swapon ${swapPartition}`, effect: `Activates the mapped swap partition ${swapPartition} for the live install session and genfstab.` });
  return `
    <section class="profile-summary-card profile-safe">
      <h4>Separate SSD format and mount path</h4>
      <p><strong>Erase boundary:</strong> formatting must touch only the mapped target partitions on ${escapeHtml(targetDisk)}. It must not touch the current OS disk ${escapeHtml(currentOsDisk)}.</p>
      <div class="boot-path-grid">
        <div>
          <strong>Formatting commands erase these target partitions</strong>
          ${formatCommands.map((item) => `<pre><code>${escapeHtml(item.command)}</code></pre><p>${escapeHtml(item.effect)}</p>`).join("")}
        </div>
        <div>
          <strong>Mount/activate commands after formatting</strong>
          ${mountCommands.map((item) => `<pre><code>${escapeHtml(item.command)}</code></pre><p>${escapeHtml(item.effect)}</p>`).join("")}
        </div>
      </div>
      <p><strong>Safety rule:</strong> this is still a preview. Copy-ready destructive commands require the Disk identity gate and exact Device Mapping values.</p>
    </section>
  `;
}

const swapStrategyCatalog = {
  none: {
    label: "No swap for now",
    status: "ready",
    showPartitionCommands: false,
    summary: "Skip swap setup during the beginner install. This is a valid simple path, especially for a VM or a machine with enough RAM.",
    active: [
      "Do not create or format a swap partition.",
      "Do not run mkswap or swapon for the example swap partition.",
      "genfstab will not include a swap entry unless swap is active."
    ],
    inactive: [
      "Swap partition commands are hidden.",
      "Swap file setup is a later installed-system task.",
      "Hibernation planning is not covered by this no-swap path."
    ]
  },
  "swap-partition": {
    label: "Swap partition",
    status: "danger",
    showPartitionCommands: true,
    summary: "Use a dedicated partition as swap. This requires an exact swap partition name because mkswap overwrites the selected partition's old contents.",
    active: [
      "Map the swap partition in Device Mapping.",
      "Run mkswap only on that exact swap partition.",
      "Run swapon so genfstab can detect active swap."
    ],
    inactive: [
      "Do not run mkswap on the root partition.",
      "Do not run mkswap on the EFI partition.",
      "Do not use this path when the swap partition is unknown."
    ]
  },
  "swap-file": {
    label: "Swap file after install",
    status: "ready",
    showPartitionCommands: false,
    summary: "Skip partition swap commands during Disk Setup and plan to create a swap file later inside the installed filesystem.",
    active: [
      "Do not create a dedicated swap partition for this path.",
      "Do not run mkswap on a partition during Disk Setup.",
      "Create and enable a swap file later after root filesystem setup is complete."
    ],
    inactive: [
      "Swap partition commands are hidden.",
      "A swap file still needs correct permissions and fstab setup later.",
      "Some hibernation setups need extra planning and are not assumed here."
    ]
  }
};

function activeSwapStrategy() {
  const key = setupProfile.swapStrategy || "none";
  return { key: swapStrategyCatalog[key] ? key : "none", ...(swapStrategyCatalog[key] || swapStrategyCatalog.none) };
}

function isSwapPartitionCommand(command) {
  const text = command.command.trim();
  return text === "mkswap /dev/nvme0n1p3" || text === "swapon /dev/nvme0n1p3";
}

function swapStrategyCommandVisible(command) {
  if (!isSwapPartitionCommand(command)) return true;
  return activeSwapStrategy().showPartitionCommands === true;
}

function swapStrategyTemplate() {
  const strategy = activeSwapStrategy();
  const swapPartition = getDeviceValue("swapPartition");
  const swapReady = strategy.key !== "swap-partition" || (swapPartition && !getDeviceUnknown("swapPartition") && looksLikePartition(swapPartition));
  return `
    <section class="profile-summary-card swap-strategy-card ${strategy.status === "danger" && !swapReady ? "profile-danger" : "profile-safe"}">
      <h4>Active swap strategy</h4>
      <p><strong>${strategy.label}:</strong> ${strategy.summary}</p>
      <div class="boot-path-grid">
        <div>
          <strong>Active path</strong>
          <ul>${strategy.active.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <strong>Not part of this path</strong>
          <ul>${strategy.inactive.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
      <p><strong>Mapped swap partition:</strong> ${escapeHtml(swapPartition || "not entered")}</p>
      <p><strong>KISS rule:</strong> no-swap, swap-partition, and swap-file are three different paths. Do not run partition swap commands unless swap partition is selected and mapped.</p>
    </section>
  `;
}

const audioPathCatalog = {
  internal: {
    label: "Internal speakers / microphone",
    status: "ready",
    summary: "Use this for laptop speakers, built-in desktop analog audio, and built-in microphones.",
    evidence: [
      "Use lspci to identify the audio controller and kernel driver.",
      "Use pactl list short sinks to find analog output sinks.",
      "Use pactl list short sources to find microphone sources and ignore monitor-only sources when testing a real mic."
    ],
    checks: [
      "PipeWire, pipewire-pulse, and WirePlumber user services are running.",
      "pavucontrol shows the intended output device and it is not muted.",
      "The default sink/source matches the built-in device before recording or playback tests."
    ],
    notThis: [
      "Do not troubleshoot HDMI first if the user wants laptop speakers.",
      "Do not assume a monitor source is a microphone.",
      "Do not install Bluetooth tools just to fix built-in analog audio."
    ]
  },
  "hdmi-displayport": {
    label: "HDMI / DisplayPort audio",
    status: "ready",
    summary: "Use this when audio should play through a monitor, TV, dock, or GPU display output.",
    evidence: [
      "Use lspci to identify the GPU and audio controller.",
      "Use pactl list short sinks to find HDMI or DisplayPort sinks.",
      "Confirm the monitor/TV input is selected and the display cable actually carries audio."
    ],
    checks: [
      "Graphics drivers are installed for the selected GPU path.",
      "The HDMI/DisplayPort sink is selected in pavucontrol.",
      "Volume is unmuted in both Linux and the monitor/TV."
    ],
    notThis: [
      "Do not expect a microphone from most HDMI/DisplayPort sinks.",
      "Do not debug laptop speakers when the selected target is monitor audio.",
      "Do not blame Firefox until system playback works outside the browser."
    ]
  },
  "usb-headset": {
    label: "USB headset or USB audio",
    status: "ready",
    summary: "Use this for USB headsets, USB microphones, DACs, audio interfaces, and webcam microphones.",
    evidence: [
      "Use lsusb to confirm the USB audio device is visible.",
      "Use pactl list short sinks for USB outputs.",
      "Use pactl list short sources for USB microphones or headset inputs."
    ],
    checks: [
      "The USB device appears after unplug/replug.",
      "The USB output/input is selected in pavucontrol.",
      "The headset hardware mute switch, if present, is off."
    ],
    notThis: [
      "Do not troubleshoot internal speakers if the selected device is USB.",
      "Do not assume the first listed sink/source is the USB device.",
      "Do not ignore cable, hub, or port problems."
    ]
  },
  bluetooth: {
    label: "Bluetooth audio",
    status: "danger",
    summary: "Use this only after basic PipeWire audio works, because Bluetooth adds adapter, radio, pairing, profile, and codec layers.",
    evidence: [
      "Use rfkill list to confirm Bluetooth is not blocked.",
      "Use lsusb or lspci to identify the Bluetooth adapter.",
      "Use Bluetooth tools only after bluez and bluez-utils are installed and the Bluetooth service is running."
    ],
    checks: [
      "Bluetooth radio is unblocked.",
      "The device is paired, trusted, and connected.",
      "The correct Bluetooth audio profile is selected in pavucontrol."
    ],
    notThis: [
      "Do not start with Bluetooth if internal or USB audio is the real target.",
      "Do not blame PipeWire alone before checking pairing and radio state.",
      "Do not treat headset microphone mode and high-quality playback mode as the same profile."
    ]
  },
  unknown: {
    label: "Audio target unknown",
    status: "danger",
    summary: "Stop and identify the desired audio device before choosing a troubleshooting path.",
    evidence: [
      "Run lspci for internal/GPU audio controllers.",
      "Run lsusb for USB audio devices and Bluetooth adapters.",
      "Run pactl list short sinks and pactl list short sources after PipeWire is running."
    ],
    checks: [
      "Choose whether the target is internal, HDMI/DisplayPort, USB, or Bluetooth.",
      "Pick one path first instead of changing several layers at once.",
      "Keep the universal PipeWire service checks as the baseline."
    ],
    notThis: [
      "Do not randomly switch devices in pavucontrol.",
      "Do not install unrelated packages before identifying the target.",
      "Do not treat no microphone and no speaker output as the same failure."
    ]
  }
};

function activeAudioPath() {
  const key = setupProfile.audioTarget || "internal";
  return { key: audioPathCatalog[key] ? key : "internal", ...(audioPathCatalog[key] || audioPathCatalog.internal) };
}

function audioPathTemplate() {
  const path = activeAudioPath();
  return `
    <section class="profile-summary-card audio-path-card ${path.status === "danger" ? "profile-danger" : "profile-safe"}">
      <h4>Active audio path</h4>
      <p><strong>${path.label}:</strong> ${path.summary}</p>
      <div class="boot-path-grid">
        <div>
          <strong>Evidence to gather</strong>
          <ul>${path.evidence.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <strong>Ready checks</strong>
          <ul>${path.checks.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
      <p><strong>Not this path:</strong></p>
      <ul>${path.notThis.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      <p><strong>KISS rule:</strong> choose one audio target, prove PipeWire is running, then route that one target before changing anything else.</p>
    </section>
  `;
}

const bootloaderBranchLabels = {
  "systemd-boot": "UEFI systemd-boot",
  "grub-uefi": "UEFI GRUB",
  "grub-bios": "legacy BIOS GRUB"
};

function activeBootloaderBranch() {
  const preference = setupProfile.bootloaderPath || "";
  if (setupProfile.bootMode === "uefi") {
    if (!preference || preference === "systemd-boot") return "systemd-boot";
    if (preference === "grub-uefi") return "grub-uefi";
    return null;
  }
  if (setupProfile.bootMode === "bios") {
    if (!preference || preference === "grub-bios") return "grub-bios";
    return null;
  }
  return null;
}

function branchMatchesProfile(branch) {
  if (!branch) return true;
  return branch === activeBootloaderBranch();
}

function desktopMatchesProfile(desktop) {
  if (!desktop) return true;
  return desktop === setupProfile.hyprland;
}

function visibleBlocksForSection(section) {
  return (section.blocks || []).filter((block) => branchMatchesProfile(block.branch) && desktopMatchesProfile(block.desktop));
}

function visibleCommandsForSection(section) {
  return (section.commands || []).filter((command) => branchMatchesProfile(command.branch) && desktopMatchesProfile(command.desktop) && diskStrategyCommandVisible(section, command) && swapStrategyCommandVisible(command));
}

function sectionBranchNotice(section) {
  const notices = [];
  if (section.title === "Audio") {
    const path = activeAudioPath();
    notices.push(`
      <section class="branch-notice ${path.status === "danger" ? "branch-notice-blocked" : "branch-notice-active"}">
        <strong>Audio path shown: ${path.label}</strong>
        <p>${escapeHtml(path.summary)} Use the universal PipeWire service, sink, and source checks below, then apply the evidence for this selected device class.</p>
      </section>
    `);
  }
  if (section.title === "Disk Setup") {
    const strategy = activeDiskStrategy();
    const hiddenCount = (section.commands || []).filter((command) => commandSafetyType(command) === "disk-write" && !diskStrategyCommandVisible(section, command)).length;
    const hiddenSwapCount = (section.commands || []).filter((command) => isSwapPartitionCommand(command) && !swapStrategyCommandVisible(command)).length;
    notices.push(`
      <section class="branch-notice ${strategy.status === "danger" ? "branch-notice-blocked" : "branch-notice-active"}">
        <strong>Disk strategy shown: ${strategy.label}</strong>
        <p>${escapeHtml(strategy.visiblePath)}${hiddenCount ? ` ${hiddenCount} destructive storage command${hiddenCount === 1 ? " is" : "s are"} hidden from this lesson right now.` : " Destructive storage commands are visible but still safety-gated before copy."}${hiddenSwapCount ? ` ${hiddenSwapCount} swap partition command${hiddenSwapCount === 1 ? " is" : "s are"} hidden by the active swap strategy.` : ""}</p>
      </section>
    `);
  }
  const hasBootloaderBranches = [...(section.blocks || []), ...(section.commands || [])].some((item) => item.branch);
  if (!hasBootloaderBranches) return notices.join("");
  const activeBranch = activeBootloaderBranch();
  const selectedPath = profileValue("bootloaderPath");
  if (activeBranch) {
    notices.push(`
      <section class="branch-notice branch-notice-active">
        <strong>Bootloader branch shown: ${bootloaderBranchLabels[activeBranch]}</strong>
        <p>The profile says boot mode is ${profileValue("bootMode")} and bootloader path is ${selectedPath}. Other bootloader branch commands are hidden by default so the learner follows one path at a time.</p>
      </section>
    `);
    return notices.join("");
  }
  if (!setupProfile.bootMode || setupProfile.bootMode === "unknown") {
    notices.push(`
      <section class="branch-notice branch-notice-blocked">
        <strong>Bootloader branches hidden</strong>
        <p>Select UEFI or legacy BIOS in the Safety Profile before using bootloader instructions. Until then, bootloader install commands stay out of the visible path.</p>
      </section>
    `);
    return notices.join("");
  }
  notices.push(`
    <section class="branch-notice branch-notice-blocked">
      <strong>Bootloader selection conflict</strong>
      <p>The selected bootloader path is ${selectedPath}, but the selected boot mode is ${profileValue("bootMode")}. Choose a matching bootloader path before continuing.</p>
    </section>
  `);
  return notices.join("");
}

function bootloaderPathChoice() {
  const preference = setupProfile.bootloaderPath || "";
  const activeBranch = activeBootloaderBranch();
  if (!activeBranch && setupProfile.bootMode && setupProfile.bootMode !== "unknown") {
    return {
      status: "danger",
      title: "Bootloader path conflict",
      defaultPath: `${profileValue("bootloaderPath")} does not match ${profileValue("bootMode")}.`,
      active: [
        "Change the bootloader path to one that matches the detected boot mode.",
        "UEFI can use systemd-boot or GRUB UEFI.",
        "Legacy BIOS uses GRUB BIOS in this walkthrough."
      ],
      inactive: [
        "Do not copy bootloader install commands while boot mode and bootloader path disagree.",
        "Do not use systemd-boot or GRUB UEFI from a legacy BIOS boot.",
        "Do not use GRUB BIOS from a UEFI boot."
      ],
      review: "One install should follow one matching bootloader branch. Fix the profile before continuing."
    };
  }
  if (setupProfile.bootMode === "uefi") {
    const usingGrub = activeBranch === "grub-uefi";
    return {
      status: "ready",
      title: "UEFI boot mode selected",
      defaultPath: usingGrub ? "Selected path: GRUB UEFI." : "Default beginner path: systemd-boot.",
      active: [
        usingGrub ? "Use the GRUB UEFI branch because it was selected in the Safety Profile." : "Use the systemd-boot UEFI path first unless there is a clear reason to choose GRUB.",
        "The EFI System Partition must be mapped and mounted at /boot for this simple path.",
        "UEFI paths use firmware variables and EFI boot files. They do not install GRUB to a whole disk MBR-style target."
      ],
      inactive: [
        "Legacy BIOS GRUB is not the active path.",
        "Do not use grub-install --target=i386-pc in a UEFI install path.",
        usingGrub ? "systemd-boot is hidden because GRUB UEFI was selected." : "GRUB UEFI remains available only if intentionally selected."
      ],
      review: preference === "grub-uefi" ? "GRUB UEFI is the active branch. Do not also install systemd-boot during the same beginner walkthrough." : "GRUB UEFI remains an alternate UEFI branch for users who intentionally choose GRUB, but beginners should use one bootloader path, not both."
    };
  }
  if (setupProfile.bootMode === "bios") {
    return {
      status: "danger",
      title: "Legacy BIOS boot mode selected",
      defaultPath: "Default beginner path: GRUB for BIOS.",
      active: [
        "Use the GRUB legacy BIOS path.",
        "BIOS GRUB installs to a whole target disk such as /dev/sda, not a partition such as /dev/sda1.",
        "If the disk uses GPT, confirm whether a tiny BIOS boot partition is required before installing GRUB."
      ],
      inactive: [
        "systemd-boot is not active because systemd-boot is for UEFI systems.",
        "GRUB UEFI is not active because --target=x86_64-efi is a UEFI target.",
        "Do not rely on EFI variables or an EFI System Partition as the BIOS boot mechanism."
      ],
      review: "The BIOS path must be handled carefully because the install target is the whole disk. Device Mapping and the Bootloader mode gate still must pass."
    };
  }
  return {
    status: "danger",
    title: "Boot mode unknown",
    defaultPath: "Default safe path: stop before bootloader install commands.",
    active: [
      "Find out whether the ISO booted in UEFI mode or legacy BIOS mode.",
      "UEFI evidence commonly includes /sys/firmware/efi/efivars existing.",
      "Legacy BIOS evidence commonly means /sys/firmware/efi/efivars is missing."
    ],
    inactive: [
      "Do not choose systemd-boot yet.",
      "Do not choose GRUB UEFI yet.",
      "Do not choose GRUB BIOS yet."
    ],
    review: "After boot mode is known, select UEFI or legacy BIOS in the Safety profile. The visible bootloader path will change."
  };
}

function bootloaderPathTemplate() {
  const choice = bootloaderPathChoice();
  return `
    <section class="profile-summary-card boot-path-card ${choice.status === "danger" ? "profile-danger" : "profile-safe"}">
      <h4>Active bootloader path</h4>
      <p><strong>${choice.title}:</strong> ${choice.defaultPath}</p>
      <div class="boot-path-grid">
        <div>
          <strong>Visible matching path</strong>
          <ul>${choice.active.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <strong>Inactive wrong-mode path</strong>
          <ul>${choice.inactive.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
      <p><strong>KISS rule:</strong> ${escapeHtml(choice.review)}</p>
    </section>
  `;
}

function networkPathChoice() {
  if (setupProfile.networkPath === "ethernet") {
    return {
      status: "ready",
      title: "Ethernet selected",
      defaultPath: "Default beginner path: plug in the cable, verify IP connectivity, then verify DNS.",
      active: [
        "Ethernet usually works automatically in the Arch ISO when the cable, adapter, router, and DHCP are working.",
        "First inspect interfaces with ip link so the user can see Ethernet-style names such as enp3s0.",
        "Then test raw IP connectivity with ping -c 3 1.1.1.1.",
        "Then test DNS with ping -c 3 archlinux.org before package installation."
      ],
      inactive: [
        "The iwctl Wi-Fi connection path is not the default for Ethernet.",
        "Do not invent a Wi-Fi device name such as wlan0 if using wired networking.",
        "Do not blame Firefox or pacman until IP connectivity and DNS have been tested."
      ],
      commands: [
        {
          command: "ip link",
          explain: "ip means inspect or change network settings. link means network interfaces. Together, ip link lists network interfaces without connecting to a website."
        },
        {
          command: "ping -c 3 1.1.1.1",
          explain: "ping tests reachability. -c 3 means send 3 probes. 1.1.1.1 is a numeric IP address, so this checks connection/routing without DNS."
        },
        {
          command: "ping -c 3 archlinux.org",
          explain: "This tests DNS plus connectivity because archlinux.org must be translated into an IP address before ping can reach it."
        }
      ],
      review: "If IP ping works but archlinux.org fails, the network is partly working and DNS is the next problem to solve."
    };
  }
  if (setupProfile.networkPath === "wifi") {
    const wifiDevice = getDeviceValue("wifiDevice") || "wlan0";
    const wifiName = getDeviceValue("wifiName") || "YourWiFi";
    const hasExactWifi = getDeviceValue("wifiDevice") && getDeviceValue("wifiName") && !getDeviceUnknown("wifiDevice") && !getDeviceUnknown("wifiName");
    return {
      status: hasExactWifi ? "ready" : "danger",
      title: "Wi-Fi selected",
      defaultPath: hasExactWifi ? "Default beginner path: use the rendered iwctl commands with your exact Wi-Fi device and network name." : "Default safe path: discover the Wi-Fi device and exact network name before rendering the final connect command.",
      active: [
        "Use iwctl in the Arch ISO to control iwd wireless networking.",
        "Run device list inside iwctl to find the real Wi-Fi device name.",
        "Scan and list networks before connecting.",
        `Final connect command should use the user's exact values: station ${wifiDevice} connect "${wifiName}".`
      ],
      inactive: [
        "Ethernet automatic setup is not the selected path.",
        "Do not copy station wlan0 connect \"YourWiFi\" unless wlan0 and YourWiFi are the real values.",
        "Do not remove quotes around a Wi-Fi name that contains spaces."
      ],
      commands: [
        {
          command: "iwctl",
          explain: "iwctl opens the interactive iwd wireless control shell. After this, the prompt is iwctl's prompt, not the normal shell prompt."
        },
        {
          command: "device list",
          explain: "device means wireless adapter category inside iwctl. list means show the adapters iwd can control."
        },
        {
          command: `station ${wifiDevice} scan`,
          explain: `station means Wi-Fi client operations. ${wifiDevice} is the Wi-Fi device value. scan asks that device to search for nearby networks.`
        },
        {
          command: `station ${wifiDevice} get-networks`,
          explain: "get-networks shows nearby Wi-Fi network names after scanning."
        },
        {
          command: `station ${wifiDevice} connect "${wifiName}"`,
          explain: `connect means join the network. "${wifiName}" is quoted so the Wi-Fi name stays one argument, especially if it contains spaces.`
        },
        {
          command: "exit",
          explain: "exit leaves the iwctl shell and returns to the normal shell prompt."
        },
        {
          command: "ping -c 3 archlinux.org",
          explain: "After connecting, this checks DNS and reachability with a real domain name."
        }
      ],
      review: "Wi-Fi should not require guesswork. If the device or network name is unknown, use Device Mapping's I do not know path before copying the final connect line."
    };
  }
  return {
    status: "danger",
    title: "Network path unknown",
    defaultPath: "Default safe path: identify Ethernet versus Wi-Fi before package installation.",
    active: [
      "Use ip link to see network interfaces.",
      "Ethernet-style names often begin with en.",
      "Wi-Fi-style names often begin with wl.",
      "After choosing Ethernet or Wi-Fi in the Safety profile, this card will show the matching setup path."
    ],
    inactive: [
      "Do not assume Ethernet is working just because a cable is nearby.",
      "Do not assume Wi-Fi is working just because a network name is visible.",
      "Do not install packages until IP connectivity and DNS are confirmed."
    ],
    commands: [
      {
        command: "ip link",
        explain: "Lists network interfaces so the user can decide whether Ethernet, Wi-Fi, or both are visible."
      },
      {
        command: "ping -c 3 1.1.1.1",
        explain: "Tests raw IP connectivity without DNS."
      },
      {
        command: "ping -c 3 archlinux.org",
        explain: "Tests DNS and reachability after a connection exists."
      }
    ],
    review: "The network path must be known before pacstrap, pacman installs, Firefox troubleshooting, or DNS debugging."
  };
}

function networkPathTemplate() {
  const choice = networkPathChoice();
  return `
    <section class="profile-summary-card network-path-card ${choice.status === "danger" ? "profile-danger" : "profile-safe"}">
      <h4>Active network path</h4>
      <p><strong>${choice.title}:</strong> ${choice.defaultPath}</p>
      <div class="boot-path-grid">
        <div>
          <strong>Visible matching path</strong>
          <ul>${choice.active.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
        <div>
          <strong>Inactive wrong-path guidance</strong>
          <ul>${choice.inactive.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
        </div>
      </div>
      <section class="network-command-list">
        <strong>Validation commands for this path</strong>
        ${choice.commands.map((item) => `
          <div class="network-command-item">
            <code>${escapeHtml(item.command)}</code>
            <p>${escapeHtml(item.explain)}</p>
          </div>
        `).join("")}
      </section>
      <p><strong>KISS rule:</strong> ${escapeHtml(choice.review)}</p>
    </section>
  `;
}

function scenarioPathTemplate() {
  const active = scenarioPath();
  const alternatives = Object.entries(scenarioCatalog)
    .filter(([key]) => key !== scenarioKey() && key !== "profile-incomplete")
    .map(([, scenario]) => scenario);
  const bootNetwork = bootNetworkPathNotes();
  return `
    <section class="profile-summary-card">
      <h4>Focused scenario path</h4>
      <p><strong>${active.label}:</strong> ${active.defaultPath}</p>
      <p><strong>Why this is the default:</strong> ${active.why}</p>
      ${bootNetwork.length ? `<ul>${bootNetwork.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>` : ""}
      <ol>
        ${active.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
      </ol>
      <details>
        <summary>Review other scenario paths</summary>
        <div class="scenario-list">
          ${alternatives.map((scenario) => `
            <section class="scenario-option">
              <h5>${scenario.label}</h5>
              <p>${scenario.defaultPath}</p>
              <p><strong>Default reason:</strong> ${scenario.why}</p>
            </section>
          `).join("")}
        </div>
      </details>
    </section>
    <section class="profile-summary-card profile-danger">
      <h4>Destructive commands remain blocked</h4>
      <p>Scenario branching does not make partitioning or formatting safe by itself. The app still needs exact Device Mapping values and a final disk identity gate before commands that erase, format, partition, resize, or install a bootloader should be treated as usable copy/paste commands.</p>
    </section>
  `;
}

function diskIdentityGateTemplate() {
  const issues = diskIdentityGateIssues();
  const passed = diskIdentityGatePassed();
  const ready = issues.length === 0;
  const targetDisk = getDeviceValue("targetDisk") || "not entered";
  const efiPartition = getDeviceValue("efiPartition") || "not entered";
  const rootPartition = getDeviceValue("rootPartition") || "not entered";
  const swapPartition = getDeviceValue("swapPartition") || "not entered";
  return `
    <section class="profile-summary-card ${passed ? "profile-safe" : "profile-danger"}">
      <h4>Disk identity gate</h4>
      <p>This gate must pass before the app reveals copy-ready partitioning or formatting commands. It is intentionally repetitive because wrong disk identity can destroy data.</p>
      <ul>
        <li><strong>Target whole disk:</strong> ${escapeHtml(targetDisk)}</li>
        <li><strong>EFI partition:</strong> ${escapeHtml(efiPartition)}</li>
        <li><strong>Root partition:</strong> ${escapeHtml(rootPartition)}</li>
        <li><strong>Swap partition:</strong> ${escapeHtml(swapPartition)}</li>
        <li><strong>Erase intent:</strong> ${profileValue("eraseIntent")}</li>
      </ul>
      \${issues.length ? `<p><strong>Still blocked:</strong></p><ul>\${issues.map((issue) => `<li>\${escapeHtml(issue)}</li>`).join("")}</ul>` : ""}
      <label class="gate-confirm">
        <input type="checkbox" data-gate="diskIdentity" \${passed ? "checked" : ""} \${ready ? "" : "disabled"}>
        <span>I have verified these exact disk and partition names by size, model, transport, serial, and mountpoints. I understand disk-writing commands can erase data on these targets.</span>
      </label>
      <p>\${passed ? "Gate passed for the current mapped values. If any mapped value changes, this confirmation must be repeated." : "Gate not passed. Disk-writing commands remain hidden and cannot be copied."}</p>
    </section>
  `;
}

function bootloaderModeGateTemplate() {
  const issues = bootloaderModeGateIssues();
  const passed = bootloaderModeGatePassed();
  const ready = issues.length === 0;
  return `
    <section class="profile-summary-card ${passed ? "profile-safe" : "profile-danger"}">
      <h4>Bootloader mode gate</h4>
      <p>This gate must pass before the app reveals copy-ready bootloader install commands. UEFI and legacy BIOS use different commands, and mixing them can leave an installed system unable to boot.</p>
      <ul>
        <li><strong>Boot mode:</strong> \${profileValue("bootMode")}</li>
        <li><strong>EFI partition:</strong> \${escapeHtml(getDeviceValue("efiPartition") || "not entered")}</li>
        <li><strong>Target whole disk:</strong> \${escapeHtml(getDeviceValue("targetDisk") || "not entered")}</li>
      </ul>
      \${issues.length ? `<p><strong>Still blocked:</strong></p><ul>\${issues.map((issue) => `<li>\${escapeHtml(issue)}</li>`).join("")}</ul>` : ""}
      <label class="gate-confirm">
        <input type="checkbox" data-gate="bootloaderMode" \${passed ? "checked" : ""} \${ready ? "" : "disabled"}>
        <span>I have confirmed the machine's boot mode and understand that UEFI bootloader commands are not the same as legacy BIOS GRUB commands.</span>
      </label>
      <p>\${passed ? "Gate passed for the current boot mode and mapped values. If boot mode or mapped values change, this confirmation must be repeated." : "Gate not passed. Bootloader install commands remain hidden and cannot be copied."}</p>
    </section>
  `;
}

function lockoutSafetyGateTemplate() {
  const issues = lockoutSafetyGateIssues();
  const passed = lockoutSafetyGatePassed();
  const ready = issues.length === 0;
  return `
    <section class="profile-summary-card ${passed ? "profile-safe" : "profile-danger"}">
      <h4>Sudo/admin lockout gate</h4>
      <p>This gate must pass before the app reveals copy-ready commands that change passwords, users, sudo access, shells, PAM/login limits, or graphical login behavior. These actions can lock the user out if the wrong account, group, file, or service is changed.</p>
      <ul>
        <li><strong>Normal username:</strong> \${escapeHtml(getDeviceValue("username") || "not entered")}</li>
        <li><strong>Current environment:</strong> \${profileValue("currentEnvironment")}</li>
        <li><strong>Recovery rule:</strong> keep a root shell, Arch ISO path, or known working admin path available until login and sudo are tested.</li>
      </ul>
      \${issues.length ? `<p><strong>Still blocked:</strong></p><ul>\${issues.map((issue) => `<li>\${escapeHtml(issue)}</li>`).join("")}</ul>` : ""}
      <label class="gate-confirm">
        <input type="checkbox" data-gate="lockoutSafety" \${passed ? "checked" : ""} \${ready ? "" : "disabled"}>
        <span>I understand that account, sudo, shell, PAM, and login-service changes can lock me out. I will keep a recovery path available and test login plus sudo before relying on the install.</span>
      </label>
      <p>\${passed ? "Gate passed for the current username and environment. If those values change, this confirmation must be repeated." : "Gate not passed. Access/login-changing commands remain hidden and cannot be copied."}</p>
    </section>
  `;
}

function securityPrivacyGateTemplate() {
  const issues = securityPrivacyGateIssues();
  const passed = securityPrivacyGatePassed();
  const ready = issues.length === 0;
  return `
    <section class="profile-summary-card ${passed ? "profile-safe" : "profile-danger"}">
      <h4>Security/privacy gate</h4>
      <p>This gate must pass before the app reveals copy-ready commands for firewall rules, process limits, PAM limits, cgroups, monitoring, process killing, or restricted shells. These actions are for protecting systems and accounts you own or administer with permission.</p>
      <ul>
        <li><strong>Current environment:</strong> \${profileValue("currentEnvironment")}</li>
        <li><strong>Privacy boundary:</strong> respect other people's privacy. Do not inspect personal files, monitor users, or restrict accounts without permission.</li>
        <li><strong>Layer 1 prevention:</strong> prefer limits, firewall defaults, and least-privilege setup before a problem starts.</li>
        <li><strong>Layer 2 detection/response:</strong> monitoring, alerts, and process killing are emergency tools, not the primary cure.</li>
        <li><strong>Layer 3 cause analysis:</strong> identify the parent process, service, shell, script, or config that caused the runaway behavior.</li>
      </ul>
      \${issues.length ? `<p><strong>Still blocked:</strong></p><ul>\${issues.map((issue) => `<li>\${escapeHtml(issue)}</li>`).join("")}</ul>` : ""}
      <label class="gate-confirm">
        <input type="checkbox" data-gate="securityPrivacy" \${passed ? "checked" : ""} \${ready ? "" : "disabled"}>
        <span>I will use security, monitoring, process-limit, and process-control steps only on systems/accounts I own or administer with permission. I understand prevention is the main protection and privacy must be respected.</span>
      </label>
      <p>\${passed ? "Gate passed for the current environment. If the environment changes, this confirmation must be repeated." : "Gate not passed. Security/privacy-sensitive commands remain hidden and cannot be copied."}</p>
    </section>
  `;
}
function syncProfileForm() {
  for (const element of profileForm.elements) {
    if (element.name && setupProfile[element.name] !== undefined) {
      element.value = setupProfile[element.name];
    }
  }
}

function checkProfileCompletion() {
  let answeredCount = 0;
  const selectElements = profileForm.querySelectorAll("select");
  selectElements.forEach((select) => {
    if (select.value !== "") {
      answeredCount++;
    }
  });

  profileAnswersCounter.textContent = `${answeredCount} of ${selectElements.length} answered`;
  
  if (answeredCount === selectElements.length) {
    profileAnswersCounter.classList.add("complete");
    beginWalkthroughBtn.disabled = false;
  } else {
    profileAnswersCounter.classList.remove("complete");
    beginWalkthroughBtn.disabled = true;
  }
}

function renderProfileSummaryDrawer() {
  const warnings = profileWarnings();
  let html = `
    <div class="drawer-section-explain">
      <h4>Active Recommended Path</h4>
      <p>${recommendedPath()}</p>
    </div>
  `;

  const strategy = activeDiskStrategy();
  html += `
    <div class="drawer-section-explain">
      <h4>Active Disk Strategy: ${strategy.label}</h4>
      <p>${escapeHtml(strategy.summary)}</p>
      <p><strong>Visible path:</strong> ${escapeHtml(strategy.visiblePath)}</p>
    </div>
  `;

  if (sameDiskPathSelected()) {
    html += `
      <div class="drawer-section-warning">
        <h4>Same-Disk Alert</h4>
        <p>You have selected a single-disk configuration. Ensure backups are verified outside this drive.</p>
      </div>
    `;
  }

  // Active Safety Gates Checklist
  html += `
    <div class="drawer-glossary">
      <h4>Safety Gates Status</h4>
      <ul>
        <li>
          <strong>Disk Identity:</strong> ${diskIdentityGatePassed() ? "✅ Passed" : "❌ Blocked (Requires target disk verification)"}
        </li>
        <li>
          <strong>Bootloader Mode:</strong> ${bootloaderModeGatePassed() ? "✅ Passed" : "❌ Blocked (Requires boot mode match)"}
        </li>
        <li>
          <strong>Sudo / Admin Lockout:</strong> ${lockoutSafetyGatePassed() ? "✅ Passed" : "❌ Blocked (Requires root/sudo password set)"}
        </li>
        <li>
          <strong>Security / Privacy:</strong> ${securityPrivacyGatePassed() ? "✅ Passed" : "❌ Blocked (Requires privacy confirmation)"}
        </li>
      </ul>
    </div>
  `;

  if (warnings.length) {
    html += `
      <div class="drawer-section-warning">
        <h4>Configuration Warnings</h4>
        <ul>
          ${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  drawerContent.innerHTML = html;
}

function computeApplicableSteps() {
  applicableSteps = [];

  // Step 1: Device Mapping Setup (Wizard Step 0)
  applicableSteps.push({
    type: "device-mapping",
    title: "Device Mapping Setup",
    summary: "Register the target storage devices and partition names before typing commands.",
    sectionTitle: "Device Mapping",
    sectionExplainText: "Arch Linux requires you to target specific partitions (EFI, root, swap) on your hard drive. Using correct names is crucial to avoid destroying data on other drives.",
    sectionTerms: ["block device", "/dev", "device name", "partition"],
    sectionSources: []
  });

  // Step 2: Loop over sections to compile milestones and commands
  sections.forEach((section) => {
    if (setupProfile.hyprland === "none") {
      if (section.title === "Graphical Desktop" || section.title === "Firefox" || section.title === "Audio") {
        return;
      }
    }

    const visibleBlocks = visibleBlocksForSection(section);
    const visibleCommands = visibleCommandsForSection(section);

    // If there is no visible content, skip the section
    if (visibleBlocks.length === 0 && visibleCommands.length === 0) {
      return;
    }

    // Add a Section Milestone step (Introduction)
    applicableSteps.push({
      type: "milestone",
      title: section.title,
      summary: section.summary,
      sectionTitle: section.title,
      blocks: visibleBlocks.filter(b => b.type !== "warn" && b.type !== "checkpoint"),
      warnings: visibleBlocks.filter(b => b.type === "warn"),
      checkpoints: visibleBlocks.filter(b => b.type === "checkpoint"),
      sectionExplainText: (section.blocks || []).filter(b => b.type !== "warn" && b.type !== "checkpoint").map(b => b.text).join("\n\n"),
      sectionTerms: section.terms || [],
      sectionSources: section.sources || []
    });

    // Add each visible command as a separate step
    visibleCommands.forEach((command) => {
      applicableSteps.push({
        type: "command",
        title: command.label,
        summary: command.purpose,
        sectionTitle: section.title,
        command: command,
        sectionExplainText: (section.blocks || []).filter(b => b.type !== "warn" && b.type !== "checkpoint").map(b => b.text).join("\n\n"),
        sectionTerms: section.terms || [],
        sectionSources: section.sources || [],
        warnings: visibleBlocks.filter(b => b.type === "warn")
      });
    });
  });
}

function examplePlaceholderFor(key) {
  switch (key) {
    case "targetDisk": return "nvme0n1 or sda";
    case "efiPartition": return "nvme0n1p1 or sda1";
    case "rootPartition": return "nvme0n1p2 or sda2";
    case "swapPartition": return "nvme0n1p3";
    case "currentOsDisk": return "nvme0n1";
    case "wifiDevice": return "wlan0";
    case "wifiName": return "SSID";
    case "username": return "ethan";
    case "hostname": return "archbox";
    default: return "";
  }
}

function renderDeviceMappingForm() {
  const keys = [
    { key: "targetDisk", title: "Target install disk", help: "The main SSD or USB drive where Arch Linux will be installed (e.g. nvme0n1 or sda)." },
    { key: "efiPartition", title: "EFI System Partition", help: "The partition where the bootloader files are stored. (e.g. nvme0n1p1 or sda1)." },
    { key: "rootPartition", title: "Root partition", help: "The partition that will hold the main Linux operating system files (e.g. nvme0n1p2 or sda2)." },
    { key: "swapPartition", title: "Swap partition (Optional)", help: "Only required if you chose the Swap Partition strategy. Otherwise, leave blank (e.g. nvme0n1p3)." },
    { key: "currentOsDisk", title: "Current OS disk (Optional)", help: "Only required for same-disk erase path to verify you are not erasing the wrong disk." },
    { key: "wifiDevice", title: "Wi-Fi device name (Optional)", help: "Only required for Wi-Fi setups (e.g. wlan0)." },
    { key: "wifiName", title: "Wi-Fi SSID / Network Name (Optional)", help: "Your wireless network name." },
    { key: "username", title: "New user account username", help: "The primary non-root username to create (e.g. your name)." },
    { key: "hostname", title: "System Hostname", help: "The name of this computer on the network (e.g. archbox)." }
  ];

  let html = `
    <div class="wizard-step-header">
      <p class="eyebrow">Device Mapping</p>
      <h2>Target Storage Configuration</h2>
      <p>Before running commands, enter the exact disk, partition, and user settings for your target machine. These will replace generic placeholders in command blocks.</p>
    </div>
    <form id="wizard-device-form" class="device-form">
  `;

  keys.forEach(({ key, title, help }) => {
    const map = deviceMap[key] || { value: "", unknown: false };
    html += `
      <div class="device-field">
        <label>
          <span class="device-field-title">${title}</span>
          <span class="device-field-help">${help}</span>
          <input type="text" name="${key}" value="${escapeHtml(map.value)}" placeholder="e.g. ${examplePlaceholderFor(key)}" ${map.unknown ? "disabled" : ""}>
        </label>
        <label class="unknown-row">
          <input type="checkbox" name="${key}__unknown" ${map.unknown ? "checked" : ""}>
          I do not know my device name
        </label>
      </div>
    `;
  });

  html += `</form>`;
  return html;
}

function renderMilestoneStep(step) {
  let html = `
    <div class="wizard-step-header">
      <p class="eyebrow">${step.sectionTitle} Milestone</p>
      <h2>${step.title}</h2>
      <p>${step.summary}</p>
    </div>
    <div class="wizard-milestone">
      <h3>Walkthrough Stage Overview</h3>
      <div class="wizard-focus-grid" style="grid-template-columns: 1fr; max-width: 600px; text-align: left;">
        ${step.blocks.map((block) => `
          <div class="wizard-focus">
            <strong>${block.title}</strong>
            <p>${block.text}</p>
          </div>
        `).join("")}
        ${step.checkpoints.map((cp) => `
          <div class="wizard-focus" style="border-color: var(--ok-line); background: var(--ok-bg);">
            <strong style="color: var(--accent-3);">✓ ${cp.title}</strong>
            <p style="color: inherit !important;">${cp.text}</p>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  return html;
}

function renderCommandStep(step) {
  const command = step.command;
  let html = `
    <div class="wizard-step-header">
      <p class="eyebrow">${step.sectionTitle}</p>
      <h2>${command.label}</h2>
      <p>${command.purpose}</p>
    </div>
    ${commandTemplate(command)}
  `;
  return html;
}

function populateDrawerContent(step) {
  if (step.type === "device-mapping") {
    const showWindowsDiscovery = setupProfile.currentEnvironment === "windows" || setupProfile.currentEnvironment === "unknown" || !setupProfile.currentEnvironment;
    const showMacDiscovery = setupProfile.currentEnvironment === "macos" || setupProfile.machineType === "mac" || setupProfile.currentEnvironment === "unknown" || !setupProfile.currentEnvironment;
    const showUnknownEnvironmentDiscovery = setupProfile.currentEnvironment === "unknown" || !setupProfile.currentEnvironment;

    let html = `
      <div class="drawer-section-explain">
        <h4>Device Discovery Guide</h4>
        <p>Follow these guides to locate your exact storage drive names. Do not copy example names blindly.</p>
      </div>
    `;

    if (showUnknownEnvironmentDiscovery) {
      html += `
        <div class="drawer-section-explain">
          <h4>Identify Install Environment</h4>
          <p>Observe your target computer's screen to see what state you are currently in:</p>
          <ul>
            <li><strong>Web Browser:</strong> You are reading this guide. Wiping only affects the target machine.</li>
            <li><strong>Terminal prompt (root@archiso ~ #):</strong> You are already inside the Arch live ISO installer.</li>
            <li><strong>Windows desktop:</strong> You are in Windows. You must boot the Arch ISO first.</li>
            <li><strong>macOS desktop:</strong> You are in macOS. You must boot the Arch ISO first.</li>
          </ul>
        </div>
      `;
    }

    if (showWindowsDiscovery) {
      html += `
        <div class="drawer-section-warning">
          <h4>Windows Storage Discovery</h4>
          <p>From Windows, open <strong>Disk Management</strong> (press Win+X, then select Disk Management) or run <strong>System Information</strong> (msinfo32) to observe system drives:</p>
          <ul>
            <li>Match your disk by its capacity (e.g. 512GB vs 1TB).</li>
            <li>Note the partition structure (e.g. EFI system partition, C: partition).</li>
            <li>Observe if BIOS Mode is <strong>UEFI</strong> or <strong>Legacy</strong>.</li>
          </ul>
        </div>
      `;
    }

    if (showMacDiscovery) {
      html += `
        <div class="drawer-section-warning">
          <h4>Mac Storage Discovery</h4>
          <p>From macOS, open <strong>Disk Utility</strong> to observe internal/external drives. Run <code>diskutil list</code> in the terminal to inspect device identifiers (e.g. <code>disk0</code>, <code>disk1</code>).</p>
        </div>
      `;
    }

    html += `
      <div class="drawer-section-explain">
        <h4>Arch ISO / Linux Discovery</h4>
        <p>If you are booted into the Arch live ISO, run the following listing command to observe device evidence without writing anything:</p>
        <pre style="background: var(--code-bg); color: var(--code-ink); padding: 8px; border-radius: 4px; font-size: 0.85rem; overflow-x: auto; font-family: monospace;"><code>lsblk -o NAME,SIZE,TYPE,MODEL,TRAN,SERIAL,MOUNTPOINTS</code></pre>
        <p>Match the target disk by name (e.g. <code>nvme0n1</code> or <code>sda</code>), capacity, model, serial, and current mountpoints.</p>
      </div>
    `;

    drawerContent.innerHTML = html;
    return;
  }

  let html = "";

  if (step.sectionExplainText) {
    html += `
      <div class="drawer-section-explain">
        <h4>General Context</h4>
        <p>${step.sectionExplainText.split("\n\n").join("</p><p>")}</p>
      </div>
    `;
  }

  if (step.warnings && step.warnings.length) {
    step.warnings.forEach((warning) => {
      html += `
        <div class="drawer-section-warning">
          <h4>⚠️ ${warning.title}</h4>
          <p>${warning.text}</p>
        </div>
      `;
    });
  }

  if (step.sectionTerms && step.sectionTerms.length) {
    const sectionTerms = step.sectionTerms.filter(t => glossary[t]);
    if (sectionTerms.length) {
      html += `
        <div class="drawer-glossary">
          <h4>📚 Glossary (Click to read)</h4>
          <ul>
            ${sectionTerms.map((term) => `
              <li>
                <button type="button" class="link-btn" data-term="${escapeHtml(term)}" style="background:none; border:none; color:var(--accent); font-weight:800; padding:0; cursor:pointer; text-align:left; text-decoration:underline;">
                  ${escapeHtml(term)}
                </button>
                : ${escapeHtml(glossary[term])}
              </li>
            `).join("")}
          </ul>
        </div>
      `;
    }
  }

  if (step.sectionSources && step.sectionSources.length) {
    html += `
      <div class="drawer-sources">
        ${sourceListTemplate(step.sectionSources, "🔗 Official Manuals & Links", true)}
      </div>
    `;
  }

  drawerContent.innerHTML = html;
}

function renderActiveStep() {
  if (currentStepIndex < 0 || currentStepIndex >= applicableSteps.length) return;
  const step = applicableSteps[currentStepIndex];

  if (step.type === "device-mapping") {
    wizardStage.innerHTML = renderDeviceMappingForm();
  } else if (step.type === "milestone") {
    wizardStage.innerHTML = renderMilestoneStep(step);
  } else if (step.type === "command") {
    wizardStage.innerHTML = renderCommandStep(step);
  }

  populateDrawerContent(step);
  updateWizardProgress();
}

function transitionToView(viewName) {
  currentView = viewName;
  localStorage.setItem("currentView", currentView);
  
  // Hide all view containers
  viewProfile.classList.add("hidden");
  viewWizard.classList.add("hidden");
  viewComplete.classList.add("hidden");
  
  progressWrap.style.display = "none";
  toggleDrawerBtn.style.display = "none";
  wizardFooter.classList.add("hidden");

  if (viewName === "profile") {
    viewProfile.classList.remove("hidden");
    renderProfileSummaryDrawer();
  } else if (viewName === "wizard") {
    viewWizard.classList.remove("hidden");
    progressWrap.style.display = "block";
    toggleDrawerBtn.style.display = "block";
    wizardFooter.classList.remove("hidden");
    renderActiveStep();
  } else if (viewName === "complete") {
    viewComplete.classList.remove("hidden");
    drawerContent.innerHTML = `
      <div class="drawer-section-explain">
        <h4>Walkthrough Complete</h4>
        <p>You have finished all installation steps. Close this window and reboot your machine to test the new Arch installation!</p>
      </div>
    `;
  }
}

function render() {
  if (currentView === "profile") {
    syncProfileForm();
    checkProfileCompletion();
    renderProfileSummaryDrawer();
  } else if (currentView === "wizard") {
    computeApplicableSteps();
    renderActiveStep();
  } else if (currentView === "complete") {
    transitionToView("complete");
  }
}

function openTermDialog(term) {
  const detail = termDetail(term);
  termTitle.textContent = term;
  termBody.innerHTML = `
    <span class="term-detail-label">Meaning</span>
    <span>${escapeHtml(detail.meaning)}</span>
    <span class="term-detail-label">Where this appears</span>
    <span>${escapeHtml(detail.appears)}</span>
    <span class="term-detail-label">Tiny example</span>
    <span>${escapeHtml(detail.example)}</span>
    <span class="term-detail-label">Safety note</span>
    <span>${escapeHtml(detail.safety)}</span>
  `;
  const rootUuid = validRootUuid();
  if (wifiDevice) replacements.push({ pattern: /\bwlan0\b/g, replacement: wifiDevice, label: `Wi-Fi device ${wifiDevice}` });
  if (wifiName) {
    const quotedWifi = quoteForDoubleQuotedCommand(wifiName);
    replacements.push({ pattern: /"Network Name"/g, replacement: quotedWifi, label: `Wi-Fi network ${quotedWifi}` });
    replacements.push({ pattern: /"YourWiFi"/g, replacement: quotedWifi, label: `Wi-Fi network ${quotedWifi}` });
  }
  if (username) replacements.push({ pattern: /\bethan\b/g, replacement: username, label: `username ${username}` });
  if (hostname) replacements.push({ pattern: /"archbox"/g, replacement: quoteForDoubleQuotedCommand(hostname), label: `hostname ${hostname}` });
  if (rootUuid) replacements.push({ pattern: /\bPASTE-ROOT-UUID-HERE\b/g, replacement: rootUuid, label: `root filesystem UUID ${rootUuid}` });
  return replacements;
}

function applyTextReplacements(value) {
  return textReplacements().reduce((result, item) => {
    const next = result.text.replace(item.pattern, item.replacement);
    if (next !== result.text) result.labels.push(item.label);
    return { text: next, labels: result.labels };
  }, { text: value, labels: [] });
}

function renderPersonalizationNote(hasDiskReplacement, hasPartitionReplacement, textReplacementLabels = []) {
  if (!hasDiskReplacement && !hasPartitionReplacement && !textReplacementLabels.length) return "";
  const targetDisk = targetDiskReplacement();
  const partitionParts = [];
  const efiPartition = validMappedPartition("efiPartition");
  const rootPartition = validMappedPartition("rootPartition");
  const swapPartition = validMappedPartition("swapPartition");
  if (efiPartition) partitionParts.push(`EFI ${efiPartition}`);
  if (rootPartition) partitionParts.push(`root ${rootPartition}`);
  if (swapPartition) partitionParts.push(`swap ${swapPartition}`);
  return `
    <section class="personalized-command-note">
      <strong>Personalized mapped value</strong>
      <p>
        ${hasDiskReplacement && targetDisk ? `Whole-disk examples were replaced with target disk ${escapeHtml(targetDisk)}. ` : ""}
        ${hasPartitionReplacement ? `Partition examples were replaced with ${escapeHtml(partitionParts.join(", "))}. ` : ""}
        ${textReplacementLabels.length ? `Text placeholders were replaced with ${escapeHtml([...new Set(textReplacementLabels)].join(", "))}. ` : ""}
        Still verify mapped values against discovery output before copying commands.
      </p>
    </section>
  `;
}

function renderCommandValue(command) {
  const targetDisk = targetDiskReplacement();
  const afterDisk = targetDisk ? replaceWholeDiskExamples(command.command, targetDisk) : command.command;
  const afterPartitions = replacePartitionExamples(afterDisk);
  const afterText = applyTextReplacements(afterPartitions);
  const hasDiskReplacement = afterDisk !== command.command;
  const hasPartitionReplacement = afterPartitions !== afterDisk;
  const replaced = afterText.text;
  const personalized = replaced !== command.command;
  const placeholderMatches = commandPlaceholderMatches(replaced);
  return {
    command: replaced,
    personalized,
    note: renderPersonalizationNote(hasDiskReplacement, hasPartitionReplacement, afterText.labels),
    placeholderMatches,
    placeholderWarning: renderPlaceholderWarning(placeholderMatches),
    copyReady: placeholderMatches.length === 0
  };
}

const commandPlaceholderRules = [
  {
    test: /\/dev\/sda(?!\d)|\/dev\/nvme0n1(?!p\d)|\/dev\/sdb(?!\d)/,
    label: "Example whole disk",
    warning: "This command still contains an example whole-disk path. A whole disk value must come from this machine's current lsblk output, not from the walkthrough text.",
    confirmed: (commandText) => {
      const targetDisk = targetDiskReplacement();
      return Boolean(targetDisk && commandText.includes(targetDisk));
    }
  },
  {
    test: /\/dev\/sda\d+|\/dev\/nvme0n1p\d+|\/dev\/sdb\d+/,
    label: "Example partition",
    warning: "This command still contains an example partition path. A partition value must match the exact EFI, root, or swap partition found on this machine.",
    confirmed: (commandText) => ["efiPartition", "rootPartition", "swapPartition"].some((key) => {
      const value = validMappedPartition(key);
      return Boolean(value && commandText.includes(value));
    })
  },
  {
    test: /\bwlan0\b/,
    label: "Example Wi-Fi device",
    warning: "wlan0 is an example Wi-Fi device name. Use the name from iwctl device list or ip link.",
    confirmed: (commandText) => validMappedText("wifiDevice") === "wlan0" && /\bwlan0\b/.test(commandText)
  },
  {
    test: /"Network Name"|"YourWiFi"/,
    label: "Example Wi-Fi network",
    warning: "This command still contains an example Wi-Fi network name. Replace it with the exact SSID, keeping quotes when the name contains spaces.",
    confirmed: (commandText) => {
      const wifiName = validMappedText("wifiName");
      return Boolean(wifiName && commandText.includes(quoteForDoubleQuotedCommand(wifiName)));
    }
  },
  {
    test: /\bPASTE-ROOT-UUID-HERE\b/,
    label: "Root UUID placeholder",
    warning: "PASTE-ROOT-UUID-HERE is not a real UUID. Replace it with the UUID of the Linux root filesystem, not the EFI partition and not swap."
  },
  {
    test: /\barchbox\b/,
    label: "Example hostname",
    warning: "archbox is an example hostname. Replace it with the computer name you actually want before writing /etc/hostname.",
    confirmed: (commandText) => validMappedText("hostname") === "archbox" && /\barchbox\b/.test(commandText)
  },
  {
    test: /\bethan\b/,
    label: "Example username",
    warning: "ethan is an example username. Replace it with the real account name before creating users, setting passwords, or changing sudo access.",
    confirmed: (commandText) => validMappedText("username") === "ethan" && /\bethan\b/.test(commandText)
  }
];

function commandPlaceholderMatches(commandText) {
  return commandPlaceholderRules.filter((rule) => rule.test.test(commandText) && !(rule.confirmed && rule.confirmed(commandText)));
}

function renderPlaceholderWarning(matches) {
  if (!matches.length) return "";
  return `
    <section class="placeholder-command-warning">
      <strong>Placeholder warning</strong>
      <ul>${matches.map((match) => `<li><strong>${escapeHtml(match.label)}:</strong> ${escapeHtml(match.warning)}</li>`).join("")}</ul>
    </section>
  `;
}

function renderLiteralPlaceholderNote(rendered) {
  if (rendered.placeholderMatches.length) {
    return `
      <section class="literal-placeholder-note placeholder-active">
        <strong>Literal text versus placeholders</strong>
        <p>Type literal command words exactly as shown, but do not copy this command yet. The highlighted example values must be replaced first: ${escapeHtml(rendered.placeholderMatches.map((match) => match.label).join(", "))}.</p>
      </section>
    `;
  }
  return `
    <section class="literal-placeholder-note">
      <strong>Literal text versus placeholders</strong>
      <p>This rendered command has no known walkthrough placeholders left. Command words and punctuation are literal. Any disk, partition, UUID, Wi-Fi, username, or hostname value shown here must still match the current machine's verified Device Mapping evidence.</p>
    </section>
  `;
}

function renderCommandWords(command, rendered) {
  const targetDisk = targetDiskReplacement();
  return command.words.map(([word, meaning]) => {
    const afterDisk = targetDisk ? replaceWholeDiskExamples(word, targetDisk) : word;
    const shownWord = applyTextReplacements(replacePartitionExamples(afterDisk)).text;
    const extra = shownWord !== word ? ` This was personalized from the example value ${word}.` : "";
    return `<li><code>${escapeHtml(shownWord)}</code>: ${meaning}${extra}</li>`;
  }).join("");
}

function renderedCommandWordList(command) {
  const targetDisk = targetDiskReplacement();
  return command.words.map(([word]) => {
    const afterDisk = targetDisk ? replaceWholeDiskExamples(word, targetDisk) : word;
    return applyTextReplacements(replacePartitionExamples(afterDisk)).text;
  });
}

function renderCommandCombinationNote(command, rendered) {
  const words = renderedCommandWordList(command);
  const wordList = words.length ? words.map((word) => `<code>${escapeHtml(word)}</code>`).join(", ") : `<code>${escapeHtml(rendered.command)}</code>`;
  return `
    <section class="command-combination-note">
      <strong>How the pieces combine</strong>
      <p>The command is built from these explained pieces: ${wordList}. Together, those pieces mean: ${command.purpose}</p>
    </section>
  `;
}

const optionExplanationMap = {
  "-A3": "grep option meaning print 3 lines after each matching line, so related device-driver context appears with the match.",
  "-F": "mkfs.fat option meaning FAT size. In mkfs.fat -F 32, it creates a FAT32 filesystem.",
  "-G": "useradd option meaning add the new user to supplementary groups listed after the option.",
  "-K": "pacstrap option meaning initialize a fresh pacman keyring in the new target system.",
  "-KILL": "kill signal argument meaning send SIGKILL, the force-kill signal that the process cannot handle or clean up from.",
  "-Q": "pacman query option meaning inspect installed package database instead of installing packages.",
  "-Qo": "pacman query-owner option meaning find which installed package owns a file path.",
  "-R": "umount option meaning recursive, so nested mounts under the target mount point are unmounted too.",
  "-S": "pacman sync/install option meaning install packages from enabled repositories.",
  "-Syu": "pacman combined sync/update options: -S selects repository sync mode, y refreshes package databases, and u upgrades installed packages.",
  "-TERM": "kill signal argument meaning send SIGTERM, a normal terminate request that gives the process a chance to exit cleanly.",
  "-U": "genfstab option meaning write filesystem identifiers as UUIDs instead of unstable device names.",
  "-ap": "pstree combined options: -a shows command arguments and -p shows process IDs.",
  "-apu": "pstree combined options: -a shows command arguments, -p shows process IDs, and -u shows user changes.",
  "-c": "count option. For ping, -c 3 means stop after 3 packets instead of running forever.",
  "-d": "duration option. For arecord, -d 5 means record for 5 seconds.",
  "-e": "ps option meaning show every process.",
  "-E": "grep option meaning extended regular expression syntax.",
  "-eo": "ps combined options: -e selects every process and -o chooses the output columns.",
  "-k": "lspci option meaning show kernel drivers handling each PCI device.",
  "-l": "list or long-format option, depending on the command. Read the command card and official source for the exact command-specific meaning.",
  "-lh": "ls combined options: -l uses long listing format and -h makes sizes human-readable.",
  "-m": "useradd option meaning create the user's home directory.",
  "-n": "journalctl option meaning show only the requested number of recent log lines.",
  "-o": "output option. It selects an output format or column list for commands such as lsblk, blkid, ps, or grub-mkconfig.",
  "-p": "select-by-property option. For ps or systemctl show, it selects the process ID or property name listed after it.",
  "-s": "selector option. Its exact meaning depends on the command, such as selecting a UUID field in blkid or selecting a shell in useradd/chsh.",
  "-sf": "ln combined options: -s creates a symbolic link and -f replaces an existing destination if needed.",
  "-u": "user option. It filters or targets a user for commands such as ps, pkill, or journalctl.",
  "-v": "invert-match option for grep, meaning show lines that do not match.",
  "--bootloader-id=GRUB": "grub-install option setting the UEFI bootloader identifier/name to GRUB.",
  "--efi-directory=/boot": "grub-install option telling GRUB where the EFI System Partition is mounted.",
  "--no-headers": "ps option hiding the header row so counts and scripts receive only process rows.",
  "--now": "systemctl option meaning start the unit immediately while also applying the requested enable action.",
  "--show": "swapon option meaning list active swap devices instead of enabling a new one.",
  "--sort=ppid": "ps option sorting the output by parent process ID.",
  "--systohc": "hwclock option meaning write the current system clock into the hardware clock.",
  "--target=i386-pc": "grub-install option selecting the legacy BIOS GRUB target.",
  "--target=x86_64-efi": "grub-install option selecting the 64-bit UEFI GRUB target.",
  "--user": "systemctl option meaning operate on the current user's systemd manager instead of the system manager."
};

function commandOptionTokens(commandText) {
  return [...new Set(commandText
    .split(/\s+/)
    .map((token) => token.trim().replace(/^[("'`]+|[)"'`,]+$/g, ""))
    .filter((token) => /^-{1,2}[A-Za-z0-9]/.test(token)))];
}

function renderCommandOptionsNote(rendered) {
  const options = commandOptionTokens(rendered.command);
  if (!options.length) return "";
  return `
    <section class="command-options-note">
      <strong>Flags and options</strong>
      <ul>
        ${options.map((option) => `<li><code>${escapeHtml(option)}</code>: ${escapeHtml(optionExplanationMap[option] || "Dash-prefixed option or signal argument. This app has detected it as option-like syntax; verify the exact meaning in the official source for this command before relying on it.")}</li>`).join("")}
      </ul>
    </section>
  `;
}

function commandPathTokens(commandText) {
  const matches = commandText.match(/(^|[\s=:])\/[A-Za-z0-9._@%+/-]+/g) || [];
  return [...new Set(matches.map((match) => match.trim().replace(/^[=:]/, "").replace(/[),]+$/g, "")))];
}

function pathExplanation(path) {
  if (path.startsWith("/dev/")) {
    return "Device path. This points to hardware or a partition exposed by Linux. Treat it as machine-specific data from discovery output, not magic text to copy from an example.";
  }
  if (path === "/mnt" || path.startsWith("/mnt/")) {
    return "Temporary install mount path. During installation, /mnt is where the new Arch system is attached before pacstrap, fstab generation, and chroot work.";
  }
  if (path === "/boot" || path.startsWith("/boot/")) {
    return "Boot-files path inside the installed system. It contains kernel, initramfs, bootloader, or EFI-related files depending on the selected boot path.";
  }
  if (path.startsWith("/etc/systemd/")) {
    return "System configuration path for systemd. Files here affect services, units, slices, or drop-ins on the installed system.";
  }
  if (path.startsWith("/etc/security/")) {
    return "Security/login configuration path. Files here can affect PAM limits and user sessions, so edits must be exact and recoverable.";
  }
  if (path.startsWith("/etc/")) {
    return "System configuration path. Files under /etc change installed-system behavior such as locale, hostname, mounts, shells, or service configuration.";
  }
  if (path.startsWith("/sys/")) {
    return "Kernel-provided evidence path. This is not a normal file to edit; it exposes live system/firmware information for inspection.";
  }
  if (path.startsWith("/usr/share/zoneinfo/")) {
    return "Time zone data path. This points to an installed time zone file used when linking /etc/localtime.";
  }
  if (path === "/bin/bash" || path === "/bin/rbash") {
    return "Shell program path. This names the login shell executable assigned to a user account.";
  }
  if (path === "/path/to/command") {
    return "Placeholder file path. Replace it with the real command path before using the command.";
  }
  if (path === "/vmlinuz-linux" || path === "/initramfs-linux.img" || path === "/intel-ucode.img" || path === "/amd-ucode.img") {
    return "Boot entry path relative to the boot partition. In a systemd-boot entry, this tells the bootloader which kernel, initramfs, or microcode file to load.";
  }
  return "Absolute filesystem path. It starts at /, the root of the Linux filesystem. Verify whether this path is a fixed system location or a value specific to this machine before using it.";
}

function renderCommandPathsNote(rendered) {
  const paths = commandPathTokens(rendered.command);
  if (!paths.length) return "";
  return `
    <section class="command-paths-note">
      <strong>Paths as data</strong>
      <ul>
        ${paths.map((path) => `<li><code>${escapeHtml(path)}</code>: ${escapeHtml(pathExplanation(path))}</li>`).join("")}
      </ul>
    </section>
  `;
}

function normalSilenceExplanation(command) {
  const expected = command.expected.toLowerCase();
  if (/(no output|usually no output|prints nothing|no text|silent|without an error|without error|returns without an error)/.test(expected)) {
    return "Silence or a return to the prompt can be normal for this command, but only when the command's expected-result text says that no output or no error is the success signal.";
  }
  if (/^(nano|sudo\s+nano|editor=.*visudo|htop|pavucontrol|firefox|xfce4-terminal)\b/i.test(command.command.trim())) {
    return "This command opens an interactive program or editor. Normal success may be a screen change, editor window, graphical app, or prompt inside that program instead of a simple printed line.";
  }
  return "Plain silence is not the main success signal for this command. If nothing appears, compare that behavior with the expected-result text and do not assume success until the next verification command confirms it.";
}

function renderExpectedOutputNote(command) {
  return `
    <section class="expected-output-note">
      <strong>Expected output, normal silence, and danger signs</strong>
      <div class="expected-output-grid">
        <div>
          <span>Success looks like</span>
          <p>${escapeHtml(command.expected)}</p>
        </div>
        <div>
          <span>Normal silence means</span>
          <p>${escapeHtml(normalSilenceExplanation(command))}</p>
        </div>
        <div>
          <span>Failure or danger looks like</span>
          <p>${escapeHtml(command.fails)}</p>
        </div>
      </div>
    </section>
  `;
}

function splitFailureExplanation(fails) {
  const parts = fails
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (parts.length <= 1) {
    return {
      meaning: "This means the command did not produce the expected result, or the visible result is not enough evidence to safely continue.",
      recovery: fails
    };
  }
  return {
    meaning: parts[0],
    recovery: parts.slice(1).join(" ")
  };
}

function renderFailureRecoveryNote(command) {
  const split = splitFailureExplanation(command.fails);
  return `
    <section class="failure-recovery-note">
      <strong>Failure before recovery</strong>
      <div class="failure-recovery-grid">
        <div>
          <span>What the failure means</span>
          <p>${escapeHtml(split.meaning)}</p>
        </div>
        <div>
          <span>What to do next</span>
          <p>${escapeHtml(split.recovery)}</p>
        </div>
      </div>
    </section>
  `;
}

function commandTemplate(command) {
  const blocked = commandBlockedBySafetyGate(command);
  const safetyType = commandSafetyType(command);
  const safety = commandSafetyMeta(command);
  const dangerClass = commandDangerClass(safetyType);
  const rendered = renderCommandValue(command);
  const copyButton = rendered.copyReady
    ? `<button class="copy-btn" type="button" data-copy="${escapeHtml(rendered.command)}">Copy</button>`
    : `<button class="copy-btn" type="button" disabled title="Fill the mapped values for this command first">Incomplete</button>`;
  if (blocked) {
    return `
      <section class="command-card command-blocked${dangerClass}">
        <div class="command-top">
          <div class="command-title-row">
            <h4>${command.label}</h4>
            ${commandSafetyBadge(command)}
          </div>
          <button class="copy-btn" type="button" disabled>Blocked</button>
        </div>
        ${sourceListTemplate(command.sources, "Official source for this command", true)}
        <section class="blocked-command">
          <strong>Command hidden until safety gate passes</strong>
          <p>This command is classified as <code>${safetyType}</code>. ${blockedCommandReason(command)}</p>
          <p><strong>What to do now:</strong> complete the Safety Profile, fill Device Mapping with exact values, verify the relevant evidence, then check the matching safety gate.</p>
        </section>
        <div class="explain-grid">
          <div class="explain-box">
            <strong>Why this is blocked</strong>
            <p>${command.purpose}</p>
          </div>
          <div class="explain-box">
            <strong>If it fails later</strong>
            <p>${command.fails}</p>
          </div>
        </div>
      </section>
    `;
  }
  return `
    <section class="command-card${dangerClass}">
      <div class="command-top">
        <div class="command-title-row">
          <h4>${command.label}</h4>
          ${commandSafetyBadge(command)}
        </div>
        ${copyButton}
      </div>
      <p class="command-safety-note">${safety.explanation}</p>
      ${destructiveCommandWarning(safetyType)}
      ${rendered.note}
      ${rendered.placeholderWarning}
      ${renderLiteralPlaceholderNote(rendered)}
      ${sourceListTemplate(command.sources, "Official source for this command", true)}
      <pre><code>${escapeHtml(rendered.command)}</code></pre>
      ${renderCommandCombinationNote(command, rendered)}
      ${renderCommandOptionsNote(rendered)}
      ${renderCommandPathsNote(rendered)}
      ${renderExpectedOutputNote(command)}
      ${renderFailureRecoveryNote(command)}
      <div class="explain-grid">
        <div class="explain-box">
          <strong>What this command does</strong>
          <p>${command.purpose}</p>
        </div>
        <div class="explain-box">
          <strong>What you should see</strong>
          <p>${command.expected}</p>
        </div>
        <div class="explain-box">
          <strong>If it fails</strong>
          <p>${command.fails}</p>
        </div>
        <div class="explain-box">
          <strong>Command words</strong>
          <ul>
            ${renderCommandWords(command, rendered)}
          </ul>
        </div>
      </div>
    </section>
  `;
}

function sourceListTemplate(sources = [], title = "Official sources", compact = false) {
  if (!sources.length) return "";
  const safeSources = sources.filter(Boolean);
  return `
    <section class="${compact ? "source-list compact" : "source-list"}">
      <h4>${title}</h4>
      ${compact ? "" : "<p class=\"source-review-note\">Official links are the technical authority. The surrounding command explanations, expected-output notes, and failure notes are app-authored beginner review text.</p>"}
      <div class="source-links">
        ${safeSources.map((source) => `
          <a href="${source.url}" target="_blank" rel="noreferrer">
            <span>${source.label}</span>
            <small>${source.note}</small>
            ${offlineSourceTemplate(source)}
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function offlineArchWikiKey(source) {
  const match = source.url.match(/^https:\/\/wiki\.archlinux\.org\/title\/([^#?]+)/);
  if (!match) return "";
  return decodeURIComponent(match[1]);
}

function offlineSourceTemplate(source) {
  const key = offlineArchWikiKey(source);
  if (!key) {
    return `<small class="offline-source-key">Offline ArchWiki: not applicable</small>`;
  }
  return `<small class="offline-source-key">Offline ArchWiki key: ${escapeHtml(key)}</small>`;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function updateProgress() {
  const percent = Math.round((completed.size / sections.length) * 100);
  progressLabel.textContent = `${percent}% complete`;
  progressBar.style.width = `${percent}%`;
  localStorage.setItem("completedLessons", JSON.stringify([...completed]));
}

lessonList.addEventListener("click", async (event) => {
  const header = event.target.closest(".lesson-header");
  const copyButton = event.target.closest("[data-copy]");
  const termButton = event.target.closest("[data-term]");

  if (header) {
    const lesson = header.closest(".lesson");
    const isOpen = lesson.classList.toggle("open");
    header.setAttribute("aria-expanded", String(isOpen));
    lesson.querySelector(".lesson-toggle").textContent = isOpen ? "-" : "+";
  }

  if (copyButton) {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.copy);
      copyButton.textContent = "Copied";
    } catch {
      copyButton.textContent = "Select text";
    }
    setTimeout(() => {
      copyButton.textContent = "Copy";
    }, 1200);
  }

  if (termButton) {
    const term = termButton.dataset.term;
    openTermDialog(term);
  }
});

glossaryPanel.addEventListener("click", (event) => {
  const termButton = event.target.closest("[data-term]");
  if (!termButton) return;
  openTermDialog(termButton.dataset.term);
});

lessonList.addEventListener("change", (event) => {
  const checkbox = event.target.closest("[data-complete]");
  if (!checkbox) return;
  const index = Number(checkbox.dataset.complete);
  if (checkbox.checked) {
    completed.add(index);
  } else {
    completed.delete(index);
  }
  updateProgress();
});

sectionNav.addEventListener("click", (event) => {
  const link = event.target.closest("[data-wizard-jump]");
  if (!link) return;
  wizardIndex = Number(link.dataset.wizardJump);
  localStorage.setItem("wizardIndex", String(wizardIndex));
  renderWizard();
});

profileForm.addEventListener("change", () => {
  const nextProfile = {};
  for (const element of profileForm.elements) {
    if (!element.name) continue;
    nextProfile[element.name] = element.value;
  }
  setupProfile = nextProfile;
  safetyGates.diskIdentityConfirmed = false;
  safetyGates.bootloaderModeConfirmed = false;
  safetyGates.lockoutSafetyConfirmed = false;
  safetyGates.securityPrivacyConfirmed = false;
  localStorage.setItem("setupProfile", JSON.stringify(setupProfile));
  localStorage.setItem("safetyGates", JSON.stringify(safetyGates));
  render();
});

deviceForm.addEventListener("input", (event) => {
  const input = event.target.closest("input[type='text']");
  if (!input) return;
  deviceMap[input.name] = {
    ...(deviceMap[input.name] || {}),
    value: input.value
  };
  safetyGates.diskIdentityConfirmed = false;
  safetyGates.bootloaderModeConfirmed = false;
  safetyGates.lockoutSafetyConfirmed = false;
  safetyGates.securityPrivacyConfirmed = false;
  localStorage.setItem("deviceMap", JSON.stringify(deviceMap));
  localStorage.setItem("safetyGates", JSON.stringify(safetyGates));
  render();
});

deviceForm.addEventListener("change", (event) => {
  const checkbox = event.target.closest("input[type='checkbox']");
  if (!checkbox || !checkbox.name.endsWith("__unknown")) return;
  const key = checkbox.name.replace("__unknown", "");
  deviceMap[key] = {
    ...(deviceMap[key] || {}),
    unknown: checkbox.checked,
    value: checkbox.checked ? "" : (deviceMap[key]?.value || "")
  };
  safetyGates.diskIdentityConfirmed = false;
  safetyGates.bootloaderModeConfirmed = false;
  safetyGates.lockoutSafetyConfirmed = false;
  safetyGates.securityPrivacyConfirmed = false;
  localStorage.setItem("deviceMap", JSON.stringify(deviceMap));
  localStorage.setItem("safetyGates", JSON.stringify(safetyGates));
  render();
});

profileSummary.addEventListener("change", (event) => {
  const gate = event.target.closest("[data-gate]");
  if (!gate) return;
  if (gate.dataset.gate === "diskIdentity") {
    safetyGates.diskIdentityConfirmed = gate.checked && diskIdentityGateIssues().length === 0;
    safetyGates.diskIdentitySignature = safetyGates.diskIdentityConfirmed ? diskIdentitySignature() : "";
  }
  if (gate.dataset.gate === "bootloaderMode") {
    safetyGates.bootloaderModeConfirmed = gate.checked && bootloaderModeGateIssues().length === 0;
    safetyGates.bootloaderModeSignature = safetyGates.bootloaderModeConfirmed ? bootloaderModeSignature() : "";
  }
  if (gate.dataset.gate === "lockoutSafety") {
    safetyGates.lockoutSafetyConfirmed = gate.checked && lockoutSafetyGateIssues().length === 0;
    safetyGates.lockoutSafetySignature = safetyGates.lockoutSafetyConfirmed ? lockoutSafetySignature() : "";
  }
  if (gate.dataset.gate === "securityPrivacy") {
    safetyGates.securityPrivacyConfirmed = gate.checked && securityPrivacyGateIssues().length === 0;
    safetyGates.securityPrivacySignature = safetyGates.securityPrivacyConfirmed ? securityPrivacySignature() : "";
  }
  localStorage.setItem("safetyGates", JSON.stringify(safetyGates));
  render();
});

wizardPrev.addEventListener("click", () => {
  wizardIndex = Math.max(0, wizardIndex - 1);
  localStorage.setItem("wizardIndex", String(wizardIndex));
  renderWizard();
  document.querySelector(".wizard").scrollIntoView({ behavior: "smooth", block: "start" });
});

wizardNext.addEventListener("click", () => {
  wizardIndex = Math.min(sections.length - 1, wizardIndex + 1);
  localStorage.setItem("wizardIndex", String(wizardIndex));
  renderWizard();
  document.querySelector(".wizard").scrollIntoView({ behavior: "smooth", block: "start" });
});

wizardUnderstand.addEventListener("click", () => {
  completed.add(wizardIndex);
  updateProgress();
  render();
});

search.addEventListener("input", render);
closeDialog.addEventListener("click", () => dialog.close());

const profileHelpDetails = {
  guideDevice: {
    title: "What are you using to read this guide?",
    body: `
      <p><strong>What this means:</strong> The device you are using to display this walkthrough right now.</p>
      <p><strong>Why it matters:</strong> Installing Arch Linux begins in a bare console terminal (the Arch ISO) with no graphical user interface. Since you cannot easily view web pages on the computer you are installing onto, it is highly recommended to read this guide from a second screen.</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>Phone / Tablet:</strong> Highly recommended. Extremely convenient because you can set the device directly next to your keyboard and follow the guide step-by-step.</li>
        <li><strong>Second computer:</strong> Excellent. Provides a full desktop browser to view command explanations side-by-side with your installation machine.</li>
        <li><strong>Same computer:</strong> Only select this if you are running a practice installation inside a Virtual Machine (VM) on your current host desktop.</li>
        <li><strong>Printed copy:</strong> Works 100% offline, but you lose search and interactive copy-paste templates.</li>
      </ul>
    `
  },
  machineType: {
    title: "What kind of computer is being installed?",
    body: `
      <p><strong>What this means:</strong> The physical (or virtual) hardware class of the computer receiving Arch Linux.</p>
      <p><strong>Why it matters:</strong> Different hardware classes require different packages and configuration paths later. For example, laptops require Wi-Fi packages and touchpad configurations, while Virtual Machines need host-specific guest utility services.</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>Generic PC:</strong> A standard desktop tower or computer with standard components and wired Ethernet.</li>
        <li><strong>Laptop:</strong> Activates touchpad drivers, battery saving settings, and wireless networking guides.</li>
        <li><strong>Mac:</strong> Apple hardware has unique keyboard shortcuts, boot manager options, and sometimes proprietary Wi-Fi firmware requirements.</li>
        <li><strong>Virtual Machine:</strong> Hides physical Wi-Fi/Bluetooth configurations and prepares system setup for virtualized disk storage.</li>
      </ul>
    `
  },
  currentEnvironment: {
    title: "What environment is the target computer in right now?",
    body: `
      <p><strong>What this means:</strong> The operating system or terminal state that is currently running on the computer being installed.</p>
      <p><strong>Why it matters:</strong> You cannot run Arch install commands from inside Windows or macOS. You must boot the computer into the Arch live installer environment (the Arch ISO) to perform the setup. Identifying your current OS helps the guide teach you how to observe your disks safely before booting into the installer.</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>Booted into the Arch ISO:</strong> The target machine is running the live command-line installer. You can proceed with partitioning and base installations.</li>
        <li><strong>Windows:</strong> The computer is running Windows. Use this state to run Disk Management, identify drive capacities, and check whether your system is using UEFI or BIOS before rebooting.</li>
        <li><strong>macOS:</strong> The Mac is booted. Use this state to run Disk Utility to observe internal/external disks.</li>
        <li><strong>Linux:</strong> The computer is running an installed Linux system. Useful for observing system configurations and disks before wiping or dual-booting.</li>
      </ul>
    `
  },
  installTarget: {
    title: "Where will Arch be installed?",
    body: `
      <p><strong>What this means:</strong> The storage disk that will hold the new Arch Linux operating system.</p>
      <p><strong>Why it matters:</strong> This is a crucial safety filter. The guide needs to know if the target drive is internal or external, and whether it shares space with another operating system, to prevent you from accidentally wiping your main drive.</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>Only internal SSD/disk:</strong> The computer has one main internal drive that will be dedicated entirely to Arch Linux.</li>
        <li><strong>Separate second internal SSD/disk:</strong> The computer has two separate internal drives. Arch will go on the second one, leaving the first one (with your main OS) completely untouched.</li>
        <li><strong>External SSD/USB drive:</strong> Installing Arch to a USB-connected external drive. This makes the system portable, but requires extra care because device names can change between boots.</li>
        <li><strong>Same disk as an existing OS:</strong> Dual-booting Arch on the same physical drive that already holds Windows, macOS, or another Linux system. Requires partition shrinking and advanced partitioning.</li>
        <li><strong>Virtual disk:</strong> A safe virtual container inside VM software (like VirtualBox or QEMU).</li>
      </ul>
    `
  },
  eraseIntent: {
    title: "Can the target disk be fully erased?",
    body: `
      <p><strong>What this means:</strong> Whether you want to wipe all files, partition tables, and operating systems on the target drive.</p>
      <p><strong>Why it matters:</strong> If you select <strong>Yes</strong>, the guide will show full-disk partitioning commands (<code>cfdisk</code>). If you select <strong>No (preserve data)</strong>, the guide blocks destructive commands to prevent data loss, helping you reuse existing space instead.</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>Yes, erase the target disk:</strong> Destroys all existing partitions and files on the drive. Simplest path for a clean install.</li>
        <li><strong>No, preserve existing data/OS:</strong> Keeps your existing partition tables. You will manually choose which partition to format, leaving other data partitions untouched.</li>
        <li><strong>Unsure:</strong> Blocks all writing commands. Helps you inspect the drive layout using <code>lsblk</code> before making a final decision.</li>
      </ul>
    `
  },
  internalDriveCount: {
    title: "How many internal SSDs/disks are in the computer?",
    body: `
      <p><strong>What this means:</strong> The physical count of internal drives plugged into your motherboard.</p>
      <p><strong>Why it matters:</strong> If your computer has multiple internal drives, Linux might name them <code>/dev/sda</code> and <code>/dev/sdb</code>, or <code>/dev/nvme0n1</code> and <code>/dev/nvme1n1</code>. If you do not verify the drive count, it is very easy to write to the wrong drive by copying a generic example. Knowing the count helps you identify which drive is which by comparing their sizes and models.</p>
    `
  },
  externalDrive: {
    title: "Is an external SSD/USB drive connected?",
    body: `
      <p><strong>What this means:</strong> Whether you have an external USB hard drive, SSD, or thumb drive plugged in (other than your Arch installation USB).</p>
      <p><strong>Why it matters:</strong> External drives appear in the block device list. If you see <code>/dev/sda</code> and <code>/dev/sdb</code>, one might be your internal drive and the other might be the external drive. The guide reminds you to compare transport types (<code>usb</code> vs <code>sata</code>/<code>nvme</code>) to separate them safely.</p>
    `
  },
  bootMode: {
    title: "Boot mode detected or expected",
    body: `
      <p><strong>What this means:</strong> The method the computer's firmware uses to start the operating system: modern <strong>UEFI</strong> or legacy <strong>BIOS</strong>.</p>
      <p><strong>Why it matters:</strong> This is one of the most technical decisions. UEFI and BIOS require completely different partitioning schemes and bootloader configurations. A mismatch means the system will not boot after installation.</p>
      <p><strong>How to find it:</strong></p>
      <ul>
        <li><strong>In the Arch ISO:</strong> Run the command <code>ls /sys/firmware/efi/efivars</code>. If the folder exists and is filled with files, your system is booted in <strong>UEFI</strong> mode. If it says "No such file or directory", you are in <strong>BIOS</strong> mode.</li>
        <li><strong>In Windows:</strong> Press <code>Win + R</code>, type <code>msinfo32</code>, press Enter, and look for "BIOS Mode" in the list. It will say UEFI or Legacy.</li>
      </ul>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>UEFI:</strong> Modern standard. Requires a GPT partition table and a dedicated <strong>EFI System Partition (ESP)</strong> formatted in FAT32.</li>
        <li><strong>Legacy BIOS:</strong> Older standard. Can boot MBR disks or GPT disks (which require a tiny 1MB BIOS boot partition for GRUB).</li>
      </ul>
    `
  },
  bootloaderPath: {
    title: "Bootloader path",
    body: `
      <p><strong>What this means:</strong> The program that starts when the computer boots, which loads the Linux kernel and hands control to Arch.</p>
      <p><strong>Why it matters:</strong> You must install and configure a bootloader before rebooting out of the installer, otherwise your computer won't know how to start your new Arch system.</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>UEFI systemd-boot:</strong> Highly recommended for UEFI systems. It is built directly into systemd, has no complex shell scripts, and uses simple text files for configuration. Extremely fast and lightweight.</li>
        <li><strong>UEFI GRUB:</strong> Traditional, powerful bootloader. Good if you want dual-boot menus or customization options, but requires more commands to install and configure.</li>
        <li><strong>Legacy BIOS GRUB:</strong> The only viable option if your machine is running in legacy BIOS mode. Installs boot code directly to the master boot record (MBR) or BIOS boot partition.</li>
      </ul>
    `
  },
  networkPath: {
    title: "Network path",
    body: `
      <p><strong>What this means:</strong> How the target computer connects to the internet to download Arch packages.</p>
      <p><strong>Why it matters:</strong> The Arch installer must download all core packages from the network. If you do not have a working internet connection, the install cannot continue.</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>Ethernet:</strong> Wired connection. Usually automatically connects via DHCP immediately upon booting the Arch ISO. Zero configuration needed.</li>
        <li><strong>Wi-Fi:</strong> Wireless connection. Requires running the <code>iwctl</code> command to scan for networks, select your SSID, and type your password.</li>
      </ul>
      <p><strong>Troubleshooting Walkthrough:</strong></p>
      <p>If your wireless device is not appearing when you run <code>iwctl</code>:</p>
      <ol>
        <li>Exit the iwctl prompt by typing <code>exit</code>.</li>
        <li>Run <code>rfkill list</code> to check if your Wi-Fi radio is blocked.</li>
        <li>If it says <strong>Soft blocked: yes</strong>, run <code>rfkill unblock wifi</code> to enable it.</li>
        <li>If it is not blocked but still missing, run <code>ip link</code> to check if the network interface is turned off (indicated by <code>DOWN</code>). Turn it on using <code>ip link set [interface] up</code>.</li>
      </ol>
    `
  },
  swapStrategy: {
    title: "Swap strategy",
    body: `
      <p><strong>What this means:</strong> Storage space allocated as virtual RAM when your physical memory is full.</p>
      <p><strong>Why it matters:</strong> Swap prevents out-of-memory crashes and is required if you want to use hibernation (suspend-to-disk).</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>No swap for now:</strong> Skip swap. Fine for practice installs or systems with high physical RAM (e.g. 16GB+).</li>
        <li><strong>Swap partition:</strong> A dedicated raw partition created during the partitioning phase. Harder to resize later.</li>
        <li><strong>Swap file after install:</strong> Highly recommended. A normal file (like <code>/swapfile</code>) created inside your main root partition after Arch is installed. Extremely easy to resize, move, or delete without modifying your disk partitions.</li>
      </ul>
    `
  },
  audioTarget: {
    title: "Audio target",
    body: `
      <p><strong>What this means:</strong> The primary hardware route for sound playback and recording.</p>
      <p><strong>Why it matters:</strong> Modern Arch desktops use PipeWire and WirePlumber to route sound. Configuring your target helps you choose the correct diagnostic commands during the audio check phase.</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>Internal speakers / microphone:</strong> Standard desktop/laptop card routing via ALSA drivers.</li>
        <li><strong>HDMI / DisplayPort audio:</strong> Sound is routed over your display cable to monitor speakers.</li>
        <li><strong>USB headset or USB audio:</strong> Uses a separate USB soundcard device class.</li>
        <li><strong>Bluetooth audio:</strong> Wireless routing. Requires enabling the <code>bluetooth</code> system service and installing Bluetooth audio profile helpers.</li>
      </ul>
    `
  },
  hyprland: {
    title: "Install Hyprland",
    body: `
      <p><strong>What this means:</strong> Choose whether you want to install a graphical interface, and specifically the modern Wayland-native Hyprland compositor.</p>
      <p><strong>Why it matters:</strong> This choice customizes the post-installation phase of the walkthrough, showing you the exact packages to install for your selected desktop or keeping the guide minimal for CLI-only setups.</p>
      <p><strong>Option Breakdown:</strong></p>
      <ul>
        <li><strong>Yes, install Hyprland:</strong> Installs the Hyprland dynamic tiling window manager, Kitty terminal emulator, and Wayland compatibility portals. Run the <code>Hyprland</code> command from the CLI after first boot to start your graphical session.</li>
        <li><strong>Xfce (X11):</strong> Installs the classic, lightweight X11-based Xfce desktop environment and the LightDM login screen greeter.</li>
        <li><strong>No Desktop / CLI Only:</strong> Skips all graphical, browser, and audio configurations, ending the installation guide at a clean shell command prompt.</li>
      </ul>
    `
  }
};

const helpDialog = document.querySelector("#help-dialog");
const helpTitle = document.querySelector("#help-title");
const helpBody = document.querySelector("#help-body");
const closeHelpDialog = document.querySelector("#close-help-dialog");

closeHelpDialog.addEventListener("click", () => helpDialog.close());

profileForm.addEventListener("click", (event) => {
  const btn = event.target.closest(".info-btn");
  if (!btn) return;
  const key = btn.dataset.help;
  const details = profileHelpDetails[key];
  if (details) {
    helpTitle.textContent = details.title;
    helpBody.innerHTML = details.body;
    helpDialog.showModal();
  }
});

render();
