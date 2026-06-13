import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureKeyvaultProviders implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Keyvault Providers',
                name: 'N8nDevAzureKeyvaultProviders',
                icon: { light: 'file:./azure-keyvault-providers.png', dark: 'file:./azure-keyvault-providers.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure management API provides RESTful web services for Azure Key Vault interaction.',
                defaults: { name: 'Azure Keyvault Providers' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureKeyvaultProvidersApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
