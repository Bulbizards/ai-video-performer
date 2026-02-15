import {
    trigger,
    transition,
    style,
    animate,
    query,
    group,
    keyframes
} from '@angular/animations';

/**
 * Liquid Glass Route Transition
 * 
 * "Deep Liquid Wave" Effect:
 * Simulates a heavy volume of water flowing over the screen.
 * Uses `clip-path` for the shape and `drop-shadow` filter to create
 * a 3D liquid edge effect (depth/thickness) as it flows down.
 */
export const routeAnimations = trigger('routeAnimations', [
    transition('* <=> *', [
        style({ position: 'relative' }),
        query(':enter, :leave', [
            style({
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                transformOrigin: 'center center' // Zoom from center
            })
        ], { optional: true }),

        group([
            // Leaving Page: Fade out + Scale down + Blur
            query(':leave', [
                animate('300ms ease-in', style({
                    opacity: 0,
                    transform: 'scale(0.95)',
                    filter: 'blur(8px)'
                }))
            ], { optional: true }),

            // Entering Page: Fade in + Scale up + Unblur
            query(':enter', [
                style({
                    opacity: 0,
                    transform: 'scale(1.05)',
                    filter: 'blur(12px)'
                }),
                animate('400ms cubic-bezier(0.2, 1, 0.2, 1)', style({ // Elastic/Snappy ease
                    opacity: 1,
                    transform: 'scale(1)',
                    filter: 'blur(0px)'
                }))
            ], { optional: true })
        ])
    ])
]);
