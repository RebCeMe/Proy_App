import React, { useState } from 'react'; // Importa React y el hook useState para manejar el estado local
// Importa los íconos de Lucide necesarios para representar las herramientas
import {
  Network,
  Shield,
  Lock,
  Terminal,
  AlertTriangle,
  Copy,
  Check,
} from 'lucide-react';

const Principales = () => { //Define componente principal
  return(
    {
      icon: Network,
      nombre: 'Nmap',
      categoria: 'Escaneo de Redes',
      descripcion: 'Herramienta de código abierto para exploración de red y auditoría de seguridad. Permite descubrir hosts y servicios en una red',
      usoCaso:'Escaneo de puertos, detección de sistemas operativos, descubrimiento de servicios',
      dificultad: 'Intermedio',
      comandos: [
        {
          id: 1,
         titulo: 'Escaneo básico de puertos',
         comando: 'nmap 192.168.1.1',
          explicacion:'Escanea los 1000 puertos más comunes del host especificado',
        },
        {
          id: 2,
          titulo: 'Escaneo de todos los puertos',
          comando: 'nmap -p- 192.168.1.1',
          explicacion: 'Escanea todos los 65535 puertos TCP',
        },
        {
          id: 3,
          titulo: 'Detectar sistema operativo',
          comando: 'sudo nmap -O 192.168.1.1',
          explicacion: 'Intenta detectar el sistema operativo del objetivo',
        },
        {
          id: 4,
          titulo: 'Escaneo de servicios y versiones',
          comando: 'nmap -sV 192.168.1.1',
          explicacion: 'Detecta las versiones de los servicios en ejecución',
        },
      ],
    },
    {
      icon: Shield,
      nombre: 'Wireshark / tcpdump',
      categoria: 'Análisis de Tráfico',
      descripcion:
        'Analizadores de paquetes de red que permiten capturar y examinar el tráfico que pasa por una interfaz de red.',
      usoCaso:
        'Análisis de protocolos, detección de intrusiones, troubleshooting de red',
      dificultad: 'Avanzado',
      comandos: [
        {
          id: 5,
          titulo: 'Capturar tráfico en una interfaz',
          comando: 'sudo tcpdump -i eth0',
          explicacion: 'Captura todo el tráfico en la interfaz eth0',
        },
        {
          id: 6,
          titulo: 'Capturar y guardar en archivo',
          comando: 'sudo tcpdump -i eth0 -w captura.pcap',
          explicacion:
            'Guarda la captura en un archivo para análisis posterior',
        },
        {
          id: 7,
          titulo: 'Filtrar tráfico HTTP',
          comando: 'sudo tcpdump -i eth0 port 80',
          explicacion: 'Captura solo tráfico del puerto 80 (HTTP)',
        },
        {
          id: 8,
          titulo: 'Ver contenido de paquetes',
          comando: 'sudo tcpdump -i eth0 -A',
          explicacion: 'Muestra el contenido ASCII de los paquetes',
        },
      ],
    },
    {
      icon: Lock,
      nombre: 'Metasploit',
      categoria: 'Pentesting',
      descripcion:
        'Framework completo para realizar pruebas de penetración. Incluye exploits, payloads y herramientas auxiliares.',
      usoCaso:
        'Pruebas de penetración, explotación de vulnerabilidades (uso ético)',
      dificultad: 'Avanzado',
      comandos: [
        {
          id: 9,
          titulo: 'Iniciar Metasploit',
          comando: 'msfconsole',
          explicacion: 'Inicia la consola interactiva de Metasploit',
        },
        {
          id: 10,
          titulo: 'Buscar exploits',
          comando: 'search type:exploit platform:linux',
          explicacion: 'Busca exploits disponibles para plataforma Linux',
        },
        {
          id: 11,
          titulo: 'Actualizar Metasploit',
          comando: 'sudo msfupdate',
          explicacion: 'Actualiza la base de datos de exploits y módulos',
        },
      ],
    },
    {
      icon: Terminal,
      nombre: 'Hydra',
      categoria: 'Fuerza Bruta',
      descripcion:
        'Herramienta de cracking de contraseñas que soporta múltiples protocolos (SSH, FTP, HTTP, etc.).',
      usoCaso:
        'Pruebas de fortaleza de contraseñas (solo uso ético y autorizado)',
      dificultad: 'Intermedio',
      comandos: [
        {
          id: 15,
          titulo: 'Ataque SSH con lista de usuarios',
          comando: 'hydra -L usuarios.txt -P passwords.txt ssh://192.168.1.1',
          explicacion:
            'Prueba combinaciones de usuarios y contraseñas contra SSH',
        },
        {
          id: 16,
          titulo: 'Ataque HTTP POST',
          comando:
            'hydra -l admin -P passwords.txt example.com http-post-form "/login:user=^USER^&pass=^PASS^:F=incorrect"',
          explicacion: 'Realiza fuerza bruta contra un formulario de login web',
        },
     ],
    },
    {
      icon: AlertTriangle,
      nombre: 'John the Ripper',
      categoria: 'Cracking de Passwords',
      descripcion:
        'Herramienta para detectar contraseñas débiles mediante fuerza bruta y ataques de diccionario.',
      usoCaso: 'Auditoría de contraseñas, recuperación de contraseñas',
      dificultad: 'Avanzado',
      comandos: [
        {
          id: 17,
          titulo: 'Crackear archivo de contraseñas',
          comando:
            'john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt',
          explicacion: 'Usa un diccionario para encontrar contraseñas',
        },
        {
          id: 18,
          titulo: 'Ver contraseñas crackeadas',
          comando: 'john --show hashes.txt',
          explicacion: 'Muestra las contraseñas que ya fueron descubiertas',
        },
      ],
    }
  );
};

export default Principales; //Exporta