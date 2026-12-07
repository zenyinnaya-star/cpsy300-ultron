# Teardown runbook

Run this only after our live presentation. Zabdiel runs it in Cloud Shell (Bash). Our resource group is cpsy300-ultron, not rg-cpsy300-project-ultron like in the brief.

```bash
RG=cpsy300-ultron
APP=fn-recipes-ultron
CA=ca-cpsy300-ultron
LANGRES=lang-recipes-ultron-4827
# 1 · AI Language: note its region, delete it, then purge it
#     (a deleted Language resource stays "soft-deleted" for 48 hours unless purged)
LANG_LOC=$(az cognitiveservices account show -g $RG -n $LANGRES --query location -o tsv)
az cognitiveservices account delete -g $RG -n $LANGRES
az cognitiveservices account purge -g $RG -n $LANGRES -l $LANG_LOC
# 2 · Bonus only: Key Vault - delete, then purge (remove the # to run these)
# az keyvault delete -n kv-ultron-4827
# az keyvault purge -n kv-ultron-4827
# az keyvault list-deleted -o table
# 3 · Everything else: the whole project resource group (5 to 15 minutes)
az group delete -n $RG --yes
# 4 · The proof (screenshot 9)
az group list -o table
az cognitiveservices account list-deleted -o table
```

What each command removes:

- RG, APP, CA, LANGRES: nothing, these just set our names for the commands below.
- LANG_LOC: nothing, it saves the Language resource's region because the purge needs it.
- az cognitiveservices account delete: deletes the AI Language resource. It stays soft-deleted for 48 hours.
- az cognitiveservices account purge: removes the soft-deleted Language resource for good.
- az keyvault delete (bonus only): deletes the Key Vault with the GitHub client secret.
- az keyvault purge (bonus only): removes the soft-deleted Key Vault for good.
- az keyvault list-deleted (bonus only): nothing, it checks no deleted vault is left.
- az group delete: deletes everything else in cpsy300-ultron: the container registry, the container app and its environment (with the GitHub sign-in), the Function App, Cosmos DB, both storage accounts, Event Grid, Service Bus, Application Insights and the GitHub Actions deploy identity.
- az group list: nothing, it shows cpsy300-ultron is gone.
- az cognitiveservices account list-deleted: nothing, it should come back empty.

After that: GitHub, then Settings, Developer settings, OAuth Apps, cpsy300-ultron-signin, Delete application (screenshot 10). We keep the repository.

The log lines with GitHub names stay in the log workspace until its retention period ends. The teardown doesn't delete them.