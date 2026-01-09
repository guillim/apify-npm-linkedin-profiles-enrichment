import { IExecuteFunctions, INodeProperties } from 'n8n-workflow';

export function buildActorInput(
	context: IExecuteFunctions,
	itemIndex: number,
	defaultInput: Record<string, any>,
): Record<string, any> {
	return {
			...defaultInput,
			// 🔎 Linkedin URLs : Person 🫂 or Company 🏛️ (startUrls)
			...((() => {
					const startUrls = context.getNodeParameter('startUrls', itemIndex, {}) as { items?: { url: string }[] };
					return startUrls?.items?.length ? { startUrls: startUrls.items } : {};
			})()),
	};
}

const authenticationProperties: INodeProperties[] = [
	{
		displayName: 'Authentication',
		name: 'authentication',
		type: 'options',
		options: [
			{
				name: 'API Key',
				value: 'apifyApi',
			},
			{
				name: 'OAuth2',
				value: 'apifyOAuth2Api',
			},
		],
		default: 'apifyApi',
		description: 'Choose which authentication method to use',
	},
];

export const actorProperties: INodeProperties[] = [
  {
    "displayName": "🔎 Linkedin URLs : Person 🫂 or Company 🏛️",
    "name": "startUrls",
    "description": "LinkedIn URLs you want to enrich. You can upload a CSV file if you want, in the format: url,id (id is useful for reference to re-import in your database)",
    "required": false,
    "default": {},
    "type": "fixedCollection",
    "typeOptions": {
      "multipleValues": true
    },
    "options": [
      {
        "name": "items",
        "displayName": "items",
        "values": [
          {
            "displayName": "item",
            "name": "url",
            "type": "string",
            "default": ""
          }
        ]
      }
    ]
  }
];

export const properties: INodeProperties[] = [...actorProperties, ...authenticationProperties];