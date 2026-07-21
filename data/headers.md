# b5t rest header api check - documentation

_Johannes Kalma, July 6, 2020_

I build this tool to verify some rest calls that didn't work. This api handler is a nodejs application. With express as rest framework handling the routering

From the raw request relevant fields are returned as json document.

https://s3.oarsnet.nl/api/headers/

Use this api to analyse body and header data of a post or get

It will return a json message. The message contains:
- data. content of a form, or the result of a bare json. Depends on Content-Type (application/json)
- headers. all sent headers in interpreted way (keys are lowercased)
- json. the same as data in json format
- query. the query field from the get (ie /?foo=bar will show {foo:bar}
- rawHeaders: a sequential array of raw header fields and values as send by client and received by server

## GET

url (with foo bar example): 
```
https://s3.oarsnet.nl/api/headers/get/?foo=bar&foo2=bar
```

you can test this url directly from your browser.


## POST

```
https://s3.oarsnet.nl/api/headers/post/
```

Try this from you html5 form application or your rest call.

Test with postman.

When opened in a browser, you will get this message "Cannot GET /headers/post/"


