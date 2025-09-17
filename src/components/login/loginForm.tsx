import { Card, CardContent, CardHeader, CardTitle, CardFooter, Button, Input, Label, Tabs, TabsContent, TabsTrigger, TabsList } from "@/components/ui";

export const LoginForm = () => {
    return (
        <div className="flex items-center justify-center">
            <Tabs>
                <TabsList>
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="register">Registro</TabsTrigger>
                </TabsList>
                <TabsContent value="login">
                    <Card className="w-full max-w-md">
                        <CardHeader>
                            <CardTitle className="text-2xl">Inicio de sesion</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-4">
                                <Label htmlFor="email" className="block text-sm font-medium">Correo</Label>
                                <Input type="email" id="email" name="email" className="mt-1 block w-full" required placeholder="me@example.com" />
                            </div>
                            <div className="grid gap-4">
                                <Label htmlFor="password" className="block text-sm font-medium">Contraseña</Label>
                                <Input type="password" id="password" name="password" className="mt-1 block w-full" required placeholder="Ingresa tu contraseña" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full">Iniciar Sesion</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
                <TabsContent value="register">
                    <Card>
                        <CardHeader>
                            <CardTitle>Registro</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div>
                                <Label htmlFor="name" className="block text-sm font-medium text-gray-700">Nombre Completo </Label>
                                <Input type="text" id="name" name="name" className="mt-1 block w-full" required placeholder="Ej: John Doe" />
                            </div>
                            <div>
                                <Label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</Label>
                                <Input type="email" id="email" name="email" className="mt-1 block w-full" required placeholder="Ej: john@example.com" />
                            </div>
                            <div>
                                <Label htmlFor="password" className="block text-sm font-medium text-gray-700">Contraseña</Label>
                                <Input type="password" id="password" name="password" className="mt-1 block w-full" required placeholder="Ingresa tu contraseña" />
                            </div>
                            <div>
                                <Label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">Confirmar Contraseña </Label>
                                <Input type="password" id="confirm-password" name="confirm-password" className="mt-1 block w-full" required placeholder="Confirma tu contraseña" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full">Registrarse</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}