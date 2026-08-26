export type CategoriaProducto = 'amigurumi' | 'cartera' | 'bolso' | 'accesorio' | 'prenda'

export interface Producto {
  id: string
  nombre: string
  categoria: CategoriaProducto
  descripcion: string | null
  precio: number
  stock: number
  destacado: boolean
  imagen_url?: string | null
  creado_en: string
}

export type ProductoFormulario = Omit<Producto, 'id' | 'creado_en'>

export interface Cliente {
  id: string
  nombre: string
  correo: string | null
  telefono: string | null
  direccion: string | null
  notas: string | null
  creado_en: string
}

export type ClienteFormulario = Omit<Cliente, 'id' | 'creado_en'>

export type EstadoPedido = 'pendiente' | 'en_proceso' | 'enviado' | 'entregado' | 'cancelado'

export interface PedidoItem {
  id: string
  pedido_id: string
  producto_id: string | null
  cantidad: number
  precio_unitario: number
  producto?: Pick<Producto, 'id' | 'nombre'> | null
}

export interface Pedido {
  id: string
  cliente_id: string | null
  estado: EstadoPedido
  total: number
  notas: string | null
  creado_en: string
  cliente?: Pick<Cliente, 'id' | 'nombre'> | null
  pedido_items?: PedidoItem[]
}

export interface PedidoItemFormulario {
  producto_id: string
  cantidad: number
  precio_unitario: number
}

export interface PedidoFormulario {
  cliente_id: string
  estado: EstadoPedido
  notas: string
  items: PedidoItemFormulario[]
}

export interface Mensaje {
  id: string
  nombre: string
  correo: string | null
  telefono: string | null
  mensaje: string
  atendido: boolean
  creado_en: string
}