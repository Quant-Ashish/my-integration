import { lazy } from 'react';

export const IntegrationPage = lazy(() => import('../../pages/QConsole/Integration'));

export const TransformerPage = lazy(() => import('../../pages/QConsole/Transformer/TransformerList'));

export const AddEditTransformer = lazy(() => import('../../pages/QConsole/Transformer/AddEditTransformer'));

export const ValidatorPage = lazy(() => import('../../pages/QConsole/Validator/ValidatorList'));

export const AddEditValidator = lazy(() => import('../../pages/QConsole/Validator/AddEditValidator'));
