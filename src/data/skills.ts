export interface Skill {
  name: string
  icon?: string
  lucideIcon?: string
}

export interface SkillCategory {
  title: string
  icon: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming & web languages',
    icon: 'Code2',
    skills: [
      { name: 'Python', icon: 'python' },
      { name: 'Java', icon: 'java' },
      { name: 'C++', icon: 'cplusplus' },
      { name: 'C#', icon: 'csharp' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Dart', icon: 'dart' },
      { name: 'Kotlin', icon: 'kotlin' },
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' }
    ]
  },
  {
    title: 'Frameworks & development',
    icon: 'Layers',
    skills: [
      { name: 'Vue.js', icon: 'vuejs' },
      { name: 'React', icon: 'react' },
      { name: 'React Native', icon: 'react' },
      { name: 'Expo', icon: 'expo' },
      { name: 'Flutter', icon: 'flutter' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: '.NET', icon: 'dotnetcore' },
      { name: 'Blazor', icon: 'blazor' },
      { name: 'ASP.NET Core', icon: 'dotnetcore' },
      { name: 'Unity', icon: 'unity' },
      { name: 'Android', icon: 'android' },
      { name: 'Wear OS', lucideIcon: 'Watch' },
      { name: 'Tailwind CSS', icon: 'tailwindcss' }
    ]
  },
  {
    title: 'Design & research',
    icon: 'Palette',
    skills: [
      { name: 'Figma', icon: 'figma' },
      { name: 'Prototyping', lucideIcon: 'PanelsTopLeft' },
      { name: 'User-centered design', lucideIcon: 'Users' },
      { name: 'Usability testing', lucideIcon: 'ClipboardCheck' },
      { name: 'HCI', lucideIcon: 'MousePointer2' },
      { name: 'Data visualization', lucideIcon: 'ChartNoAxesCombined' },
      { name: 'Computer vision', lucideIcon: 'ScanEye' },
      { name: 'Interaction design', lucideIcon: 'Hand' },
      { name: 'UML', lucideIcon: 'Workflow' }
    ]
  },
  {
    title: 'Tools & technologies',
    icon: 'Database',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'SQL', lucideIcon: 'Database' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Android Studio', icon: 'androidstudio' },
      { name: 'Visual Studio', icon: 'visualstudio' },
      { name: 'Firebase', icon: 'firebase' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'Docker', icon: 'docker' },
      { name: 'SPARQL', lucideIcon: 'Network' },
      { name: 'GraphDB', lucideIcon: 'Share2' },
      { name: 'REST APIs', lucideIcon: 'Server' },
      { name: 'Arduino', icon: 'arduino' },
      { name: 'ESP32', lucideIcon: 'Cpu' },
      { name: 'KiCad', lucideIcon: 'CircuitBoard' },
      { name: 'IoT', lucideIcon: 'Wifi' },
      { name: 'Embedded systems', lucideIcon: 'Microchip' }
    ]
  }
]