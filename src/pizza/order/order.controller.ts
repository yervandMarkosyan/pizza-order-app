import { Controller, Post, Body, Get, Res, Req } from '@nestjs/common';
import { OrderService } from './order.service';
import { PizzaOrder } from './entities/pizza-order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { type Response, type Request } from 'express';

@Controller('orders')
export class OrderController {
    constructor(private readonly orderService: OrderService) { }

    @Post()
    async create(@Body() dto: CreateOrderDto, @Res() res: Response) {
        const errors: Record<string, string> = {};

        if (!dto.deliveryName || dto.deliveryName.trim() === '') {
            errors.deliveryName = 'Name is required';
        }
        if (!dto.deliveryStreet || dto.deliveryStreet.trim() === '') {
            errors.deliveryStreet = 'Street address is required';
        }
        if (!dto.deliveryCity || dto.deliveryCity.trim() === '') {
            errors.deliveryCity = 'City is required';
        }
        if (!dto.deliveryState || dto.deliveryState.trim() === '') {
            errors.deliveryState = 'State is required';
        }
        if (!dto.deliveryZip || dto.deliveryZip.trim() === '') {
            errors.deliveryZip = 'Zip code is required';
        }
        if (!dto.ccNumber || dto.ccNumber.trim() === '') {
            errors.ccNumber = 'Credit card number is required';
        }
        if (!dto.ccExpiration || dto.ccExpiration.trim() === '') {
            errors.ccExpiration = 'Expiration date is required';
        }
        if (!dto.ccCVV || dto.ccCVV.trim() === '') {
            errors.ccCVV = 'CVV is required';
        }

        if (Object.keys(errors).length > 0) {
            const pizzas = await this.orderService.getAllPizzas();
            return res.render('orders', {
                pizzaOrder: dto,
                errors,
                pizzas,
            });
        }


        const order = Object.assign(new PizzaOrder(), dto);
        await this.orderService.create(order);
        res.redirect('/design');
    }

    @Get('current')
    async renderOrderForm(@Req() req: Request, @Res() res: Response) {
        let pizzas: any[] = [];

        try {
            const raw = req.cookies?.pizzas;
            pizzas = raw ? JSON.parse(raw) : [];
            if (!Array.isArray(pizzas)) pizzas = []; // ✅ Ensure it's an array
        } catch (err) {
            console.error('Failed to parse pizzas cookie:', err);
            pizzas = [];
        }

        res.render('orders', {
            pizzaOrder: {},
            errors: {},
            pizzas,
        });
        res.clearCookie('pizzas');
    }
}